"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { useBoardList } from "@/app/hooks/useBoard";

const formatDotDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr.slice(0, 10).replace(/-/g, ".");
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
};

export default function MainNotice() {
    const { data, isLoading, isError } = useBoardList({
        boardType: "NOTICE",
        page: 1,
        perPage: 8,
        searchType: "all",
        keyword: "",
    });

    const notices = data && data.data ? data.data : [];

    return (
        <div className="main-content-wrap main-content-wrap03">
            <div className="main-content-box01">
                <div className="main-mini-wrap">
                    <h3 className="main-title">공지사항</h3>
                    <div className="main-notice-box">
                        {isLoading ? (
                            <p className="empty-txt">공지사항을 불러오는 중입니다...</p>
                        ) : isError ? (
                            <p className="empty-txt">공지사항을 불러오지 못했습니다.</p>
                        ) : notices.length === 0 ? (
                            <p className="empty-txt">등록된 공지사항이 없습니다.</p>
                        ) : (
                            <>
                                <Swiper
                                    modules={[Navigation, Autoplay]}
                                    navigation={{
                                        prevEl: ".main-notice-prev",
                                        nextEl: ".main-notice-next",
                                    }}
                                    autoplay={{
                                        delay: 5000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    breakpoints={{
                                        0: {
                                            slidesPerView: 1.3,
                                            spaceBetween: 16,
                                        },
                                        768: {
                                            slidesPerView: 2.2,
                                            spaceBetween: 16,
                                        },
                                        1024: {
                                            slidesPerView: 2.5,
                                            spaceBetween: 16,
                                        },
                                        1280: {
                                            slidesPerView: 4,
                                            spaceBetween: 40,
                                        },
                                    }}
                                    className="main-notice-swiper"
                                >
                                    {notices.map((item) => (
                                        <SwiperSlide key={item.id}>
                                            <Link
                                                className="notice-con-box"
                                                href={`/community/notice/${item.id}`}
                                            >
                                                <p className="mini-cate">
                                                    {item.topNoticeYn ? "주요공지" : item.category || "공지사항"}
                                                </p>
                                                <p className="mini-title">{item.title}</p>
                                                <p className="mini-date">{formatDotDate(item.createdAt)}</p>
                                            </Link>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                                <div className="control-wrap">
                                    <button className="main-notice-prev" type="button">
                                        이전
                                    </button>
                                    <button className="main-notice-next" type="button">
                                        다음
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    <Link className="btn-more white" href="/community/notice">
                        VIEW MORE
                    </Link>
                </div>
            </div>
        </div>
    );
}