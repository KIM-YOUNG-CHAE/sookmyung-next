"use client";

import Link from "next/link";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useBoardList } from "@/app/hooks/useBoard";

const fallbackImages = ["01", "02", "03", "04"];

const formatGalleryDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr.slice(0, 10).replace(/-/g, ".");
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
};

export default function MainGallery() {
    const { data, isLoading, isError } = useBoardList({
        boardType: "GALLERY",
        page: 1,
        perPage: 8,
        searchType: "all",
        keyword: "",
    });

    const galleryList = data && data.data ? data.data : [];

    return (
        <div className="main-content-wrap main-content-wrap05">
            <div className="main-content-box01">
                <div className="main-mini-wrap">
                    <div className="main-gallery-box">
                        <div className="main-title-box">
                            <h3 className="main-title">포토갤러리</h3>
                            <div className="control-wrap">
                                <button className="btn-gallery-prev" type="button">
                                    이전
                                </button>
                                <button className="btn-gallery-next" type="button">
                                    다음
                                </button>
                            </div>
                        </div>

                        {isLoading ? (
                            <p className="empty-txt">포토갤러리를 불러오는 중입니다...</p>
                        ) : isError ? (
                            <p className="empty-txt">포토갤러리를 불러오지 못했습니다.</p>
                        ) : galleryList.length === 0 ? (
                            <p className="empty-txt">등록된 갤러리 게시글이 없습니다.</p>
                        ) : (
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                autoplay={{
                                    delay: 5000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }}
                                navigation={{
                                    prevEl: ".btn-gallery-prev",
                                    nextEl: ".btn-gallery-next",
                                }}
                                breakpoints={{
                                    0: {
                                        slidesPerView: 1.2,
                                        spaceBetween: 16,
                                        slidesPerGroup: 1,
                                    },
                                    1024: {
                                        slidesPerView: 1.8,
                                        spaceBetween: 16,
                                        slidesPerGroup: 1,
                                    },
                                    1280: {
                                        slidesPerView: 2,
                                        spaceBetween: 40,
                                        slidesPerGroup: 2,
                                    },
                                }}
                                className="main-gallery-swiper"
                            >
                                {galleryList.map((item, index) => {
                                    const imgNum = fallbackImages[index % fallbackImages.length];
                                    const imgSrc = item.thumbUrl ? item.thumbUrl : `/assets/images/main/img-news${imgNum}.jpg`;

                                    return (
                                        <SwiperSlide key={item.id}>
                                            <Link
                                                className="gallery-con-box"
                                                href={`/community/gallery/${item.id}`}
                                            >
                                                <div className="gallery-img-box img-ratio">
                                                    <img src={imgSrc} alt={item.title} />
                                                </div>
                                                <div className="gallery-txt-box">
                                                    <p className="mini-title">{item.title}</p>
                                                    <p className="mini-date">{formatGalleryDate(item.createdAt)}</p>
                                                </div>
                                            </Link>
                                        </SwiperSlide>
                                    );
                                })}
                            </Swiper>
                        )}
                    </div>

                    <Link className="btn-more white" href="/community/gallery">
                        VIEW MORE
                    </Link>
                </div>

                <div className="marquee-wrap">
                    <div className="marquee-box">
                        <p>SOOKMYUNG WOMEN’S UNIVERSITY DIVISION OF LAW</p>
                    </div>
                    <div className="marquee-box">
                        <p>SOOKMYUNG WOMEN’S UNIVERSITY DIVISION OF LAW</p>
                    </div>
                </div>
            </div>
        </div>
    );
}