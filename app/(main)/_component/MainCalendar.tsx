"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useScheduleList } from "@/app/hooks/useSchedule";
import { ScheduleItem } from "@/app/types/schedule";

function formatShortDate(dateStr: string): string {
    const clean = dateStr.slice(0, 10);
    const parts = clean.split("-");
    if (parts.length < 3) return clean;
    const month = String(Number(parts[1])).padStart(2, "0");
    const day = String(Number(parts[2])).padStart(2, "0");
    return `${month}.${day}`;
}

function formatPeriodLabel(item: ScheduleItem): string {
    const startLabel = formatShortDate(item.startDate);
    if (!item.endDate) return startLabel;
    const endLabel = formatShortDate(item.endDate);
    return startLabel === endLabel ? startLabel : `${startLabel} - ${endLabel}`;
}

function getMonthNumber(dateStr: string): number {
    const month = Number(dateStr.slice(0, 10).split("-")[1]);
    return month ? month : 0;
}

function getDayNumber(dateStr: string): number {
    const day = Number(dateStr.slice(0, 10).split("-")[2]);
    return day ? day : 0;
}

function isDateInRange(item: ScheduleItem, year: number, month: number, day: number): boolean {
    const targetValue = year * 10000 + month * 100 + day;
    const startParts = item.startDate.slice(0, 10).split("-").map(Number);
    const endParts = (item.endDate ? item.endDate : item.startDate).slice(0, 10).split("-").map(Number);

    if (startParts.length < 3 || endParts.length < 3) return false;
    const startValue = startParts[0] * 10000 + startParts[1] * 100 + startParts[2];
    const endValue = endParts[0] * 10000 + endParts[1] * 100 + endParts[2];

    return targetValue >= startValue && targetValue <= endValue;
}

export default function MainCalendar() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const initialMonth = now.getMonth() + 1;
    const todayDate = now.getDate();

    const [selectedYear, setSelectedYear] = useState<number>(currentYear);
    const [selectedMonth, setSelectedMonth] = useState<number>(initialMonth);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);

    const { data: schedules = [], isLoading } = useScheduleList({ year: selectedYear });

    useEffect(() => {
        setSelectedDay(null);
    }, [selectedMonth, selectedYear]);

    const prevMonth = selectedMonth === 1 ? 12 : selectedMonth - 1;
    const nextMonth = selectedMonth === 12 ? 1 : selectedMonth + 1;

    const handlePrevMonth = () => {
        if (selectedMonth === 1) {
            setSelectedMonth(12);
            setSelectedYear((prev) => prev - 1);
        } else {
            setSelectedMonth((prev) => prev - 1);
        }
    };

    const handleNextMonth = () => {
        if (selectedMonth === 12) {
            setSelectedMonth(1);
            setSelectedYear((prev) => prev + 1);
        } else {
            setSelectedMonth((prev) => prev + 1);
        }
    };

    const daysInMonth = useMemo(() => {
        const lastDay = new Date(selectedYear, selectedMonth, 0).getDate();
        return Array.from({ length: lastDay }, (_, idx) => idx + 1);
    }, [selectedYear, selectedMonth]);

    const scheduledStartDays = useMemo(() => {
        const startDaySet = new Set<number>();
        if (!Array.isArray(schedules)) return startDaySet;

        for (const item of schedules) {
            const clean = item.startDate.slice(0, 10);
            const [y, m, d] = clean.split("-").map(Number);
            if (y === selectedYear && m === selectedMonth && d) {
                startDaySet.add(d);
            }
        }

        return startDaySet;
    }, [schedules, selectedYear, selectedMonth]);

    const monthSchedules = useMemo(() => {
        if (!Array.isArray(schedules)) return [];
        const filtered = schedules.filter((item) => {
            const startMonth = getMonthNumber(item.startDate);
            const endMonth = item.endDate ? getMonthNumber(item.endDate) : startMonth;
            return selectedMonth >= startMonth && selectedMonth <= endMonth;
        });

        if (!selectedDay) return filtered;

        return [...filtered].sort((a, b) => {
            const aMatch = isDateInRange(a, selectedYear, selectedMonth, selectedDay) ? 0 : 1;
            const bMatch = isDateInRange(b, selectedYear, selectedMonth, selectedDay) ? 0 : 1;
            if (aMatch !== bMatch) return aMatch - bMatch;
            return getDayNumber(a.startDate) - getDayNumber(b.startDate);
        });
    }, [schedules, selectedYear, selectedMonth, selectedDay]);

    return (
        <div className="main-content-wrap main-content-wrap02">
            <div className="main-content-box01">
                <div className="main-mini-wrap">
                    <div className="main-schedule-box">
                        <div className="main-title-box">
                            <h3 className="main-title">학사일정</h3>
                            <div className="month-box mobile-hide">
                                <button
                                    className="btn-sche-prev month-prev"
                                    type="button"
                                    title="이전 버튼"
                                    onClick={handlePrevMonth}
                                >
                                    <span className="hide">이전 월</span>
                                </button>
                                <ul className="month-list">
                                    <li>
                                        <a
                                            href="#none"
                                            className="prevMonth"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handlePrevMonth();
                                            }}
                                        >
                                            {prevMonth}월
                                        </a>
                                    </li>
                                    <li className="active">
                                        <a
                                            href="#none"
                                            className="month"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            {selectedMonth}월
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#none"
                                            className="nextMonth"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleNextMonth();
                                            }}
                                        >
                                            {nextMonth}월
                                        </a>
                                    </li>
                                </ul>
                                <button
                                    className="btn-sche-next month-next"
                                    type="button"
                                    title="다음 버튼"
                                    onClick={handleNextMonth}
                                >
                                    <span className="hide">다음 월</span>
                                </button>
                            </div>
                            <div className="m-month-box pc-hide">
                                <div className="m-month-box pc-hide">
                                    <label className="hide" htmlFor="main_month">
                                        월 선택
                                    </label>
                                    <select
                                        id="main_month"
                                        value={String(selectedMonth)}
                                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                                    >
                                        {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => (
                                            <option key={m} value={String(m)}>
                                                {m}월
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="mini-calendar-box">
                            <div className="mini-date-box">
                                <Swiper
                                    modules={[Navigation]}
                                    slidesPerView={"auto"}
                                    navigation={{
                                        prevEl: ".btn-date-prev",
                                        nextEl: ".btn-date-next",
                                    }}
                                    autoplay={{
                                        delay: 5000,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    className="mini-date-swiper"
                                >
                                    {daysInMonth.map((dayNumber) => {
                                        const dayString = String(dayNumber).padStart(2, "0");
                                        const isToday =
                                            selectedYear === currentYear &&
                                            selectedMonth === initialMonth &&
                                            dayNumber === todayDate;
                                        const hasScheduleStart = scheduledStartDays.has(dayNumber);

                                        return (
                                            <SwiperSlide key={dayString}>
                                                <a
                                                    className={`mini-date ${isToday ? "today" : ""} ${hasScheduleStart ? "active" : ""}`}
                                                    href="#none"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setSelectedDay((prev) =>
                                                            prev === dayNumber ? null : dayNumber
                                                        );
                                                    }}
                                                >
                                                    {dayString}
                                                </a>
                                            </SwiperSlide>
                                        );
                                    })}
                                </Swiper>
                                <div className="control-wrap">
                                    <button className="btn-date-prev" type="button">
                                        이전
                                    </button>
                                    <button className="btn-date-next" type="button">
                                        다음
                                    </button>
                                </div>
                            </div>
                            <div className="mini-sche-box">
                                {isLoading ? (
                                    <p className="mini-empty">학사일정을 불러오는 중입니다...</p>
                                ) : monthSchedules.length === 0 ? (
                                    <p className="mini-empty">{selectedMonth}월 학사일정이 없습니다.</p>
                                ) : (
                                    <Swiper
                                        key={`${selectedYear}-${selectedMonth}-${selectedDay ? selectedDay : "all"}`}
                                        slidesPerView={"auto"}
                                        observeParents={true}
                                        observer={true}
                                        breakpoints={{
                                            0: {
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
                                        className="mini-sche-swiper"
                                    >
                                        {monthSchedules.map((item) => {
                                            const titleText = item.title
                                                ? item.title
                                                : item.content
                                                  ? item.content
                                                  : "학사일정";
                                            return (
                                                <SwiperSlide key={item.id}>
                                                    <Link href="/academic/schedule" className="sche-con-box">
                                                        <p className="mini-period">{formatPeriodLabel(item)}</p>
                                                        <p className="mini-title">{titleText}</p>
                                                    </Link>
                                                </SwiperSlide>
                                            );
                                        })}
                                    </Swiper>
                                )}
                            </div>
                        </div>
                        <Link className="btn-more" href="/academic/schedule">
                            VIEW MORE
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}