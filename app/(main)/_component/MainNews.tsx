"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Grid } from "swiper/modules";
import { useState, useEffect, useRef } from "react";
import { NEWS_CATEGORIES } from "@/app/constants/board";
import { useBoardList } from "@/app/hooks/useBoard";

const formatNewsDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr.slice(0, 10).replace(/-/g, ".");
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
};

export default function MainNews() {
    const [activeTab, setActiveTab] = useState<string>("all");
    const containerRef = useRef<HTMLDivElement>(null);

    const { data, isLoading, isError } = useBoardList({
        boardType: "NEWS",
        page: 1,
        perPage: 16,
        category: activeTab === "all" ? undefined : activeTab,
        searchType: "all",
        keyword: "",
    });

    const newsList = data && data.data ? data.data : [];
    const currentSlides = newsList.slice(0, 16);

    const slidesPerGroup = 4;
    const calculatedGroupSize = slidesPerGroup * 2; // 8개
    const remainder = currentSlides.length % calculatedGroupSize;
    const missingSlides = remainder === 0 ? 0 : calculatedGroupSize - remainder;
    const emptySlidesCount = missingSlides > 0 ? missingSlides : 0;

    // 높이 계산
    const setBoxHeight = () => {
        if (!containerRef.current) return;
        const parentBox = containerRef.current.querySelector(".main-news-box") as HTMLElement | null;
        const activeContent = containerRef.current.querySelector(".miniboard-content") as HTMLElement | null;

        if (parentBox && activeContent) {
            const contentTop = activeContent.offsetTop;
            const contentHeight = activeContent.offsetHeight;
            parentBox.style.height = `${contentTop + contentHeight}px`;
        }
    };

    useEffect(() => {
        setBoxHeight();
        window.addEventListener("resize", setBoxHeight);
        return () => {
            window.removeEventListener("resize", setBoxHeight);
        };
    }, [activeTab, currentSlides.length, isLoading]);

    return (
        <div className="main-content-wrap main-content-wrap04" ref={containerRef}>
            <div className="main-content-box01">
                <div className="main-mini-wrap">
                    <h3 className="main-title">동문소식</h3>
                    <div className="main-news-box">
                        <ul className="mini-tab-box custom-scrollbar">
                            {NEWS_CATEGORIES.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <li key={tab.id} className={isActive ? "active" : ""}>
                                        <a
                                            href="#none"
                                            title={tab.label}
                                            className="btn-mini-tab"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setActiveTab(tab.id);
                                            }}
                                        >
                                            {tab.label}
                                        </a>
                                        {isActive && (
                                            <div className="miniboard-content">
                                                {isLoading ? (
                                                    <p className="empty-txt">동문소식을 불러오는 중입니다...</p>
                                                ) : isError ? (
                                                    <p className="empty-txt">동문소식을 불러오지 못했습니다.</p>
                                                ) : currentSlides.length === 0 ? (
                                                    <p className="empty-txt">등록된 소식이 없습니다.</p>
                                                ) : (
                                                    <>
                                                        <Swiper
                                                            modules={[Navigation, Autoplay, Grid]}
                                                            loop={false}
                                                            navigation={{
                                                                prevEl: ".main-news-prev",
                                                                nextEl: ".main-news-next",
                                                            }}
                                                            autoplay={{
                                                                delay: 5000,
                                                                disableOnInteraction: false,
                                                                pauseOnMouseEnter: true,
                                                            }}
                                                            breakpoints={{
                                                                1280: {
                                                                    slidesPerView: 4,
                                                                    slidesPerGroup: 4,
                                                                    spaceBetween: 40,
                                                                    grid: { rows: 2, fill: "row" },
                                                                },
                                                                1024: {
                                                                    slidesPerView: 4,
                                                                    slidesPerGroup: 4,
                                                                    spaceBetween: 20,
                                                                    grid: { rows: 2, fill: "row" },
                                                                },
                                                                0: {
                                                                    slidesPerView: "auto",
                                                                    slidesPerGroup: 1,
                                                                    spaceBetween: 16,
                                                                    grid: { rows: 1, fill: "row" },
                                                                },
                                                            }}
                                                            onInit={setBoxHeight}
                                                            onResize={setBoxHeight}
                                                            onUpdate={setBoxHeight}
                                                            className="main-news-swiper"
                                                        >
                                                            {currentSlides.map((item, index) => {
                                                                const fallbackImg = `/assets/images/main/img-news0${(index % 9) + 1}.jpg`;
                                                                const imgSrc = item.thumbUrl ? item.thumbUrl : fallbackImg;

                                                                return (
                                                                    <SwiperSlide key={item.id}>
                                                                        <Link
                                                                            className="news-con-box"
                                                                            href={`/community/news/${item.id}`}
                                                                        >
                                                                            <div className="news-img-box">
                                                                                <img src={imgSrc} alt={item.title} />
                                                                            </div>
                                                                            <div className="news-dim-box">
                                                                                <div className="news-txt-box">
                                                                                    <p className="news-title">
                                                                                        <span className="title">{item.title}</span>
                                                                                        <span className="writer">{item.writer}</span>
                                                                                    </p>
                                                                                    <p className="news-detail">
                                                                                        {formatNewsDate(item.createdAt)}
                                                                                    </p>
                                                                                </div>
                                                                            </div>
                                                                        </Link>
                                                                    </SwiperSlide>
                                                                );
                                                            })}

                                                            {Array.from({ length: emptySlidesCount }).map((_, idx) => (
                                                                <SwiperSlide key={`empty-${idx}`} className="empty-slide" />
                                                            ))}
                                                        </Swiper>

                                                        <div className="control-wrap">
                                                            <button className="main-news-prev" type="button">
                                                                이전
                                                            </button>
                                                            <button className="main-news-next" type="button">
                                                                다음
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                                <Link className="btn-more" href="/community/news">
                                                    VIEW MORE
                                                </Link>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}