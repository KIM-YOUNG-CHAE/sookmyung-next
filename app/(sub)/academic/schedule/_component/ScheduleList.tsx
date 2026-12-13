"use client";

import { useMemo, useState } from "react";
import BoardButton from "@/app/components/community/(common)/BoardButton";
import { useScheduleList } from "@/app/hooks/useSchedule";
import { ScheduleItem } from "@/app/types/schedule";


const WEEKDAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

function parseDateParts(dateStr: string) {
    const parts = dateStr.split("-").map(Number);
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    const dateObj = new Date(year, (month ? month : 1) - 1, day ? day : 1);
    const dayLabel = `${String(day ? day : 1).padStart(2, "0")}(${WEEKDAY_NAMES[dateObj.getDay()]})`;
    return { year, month, dayLabel };
}

export default function ScheduleList() {
    const [selectedYear, setSelectedYear] = useState<number>(2026);
    const [activeMonthKey, setActiveMonthKey] = useState<string>("2026-12");

    const { data: schedules = [], isLoading, isError, error } = useScheduleList({
        year: selectedYear,
    });

    // 3월 ~ 12월(현재 연도) + 1월 ~ 2월(다음 연도) 탭 구성
    const monthTabs = useMemo(() => {
        const nextYear = selectedYear + 1;
        const shortNextYear = String(nextYear).slice(-2);

        const currentYearMonths = Array.from({ length: 10 }, (_, idx) => {
            const month = idx + 3; // 3 ~ 12
            return {
                key: `${selectedYear}-${month}`,
                year: selectedYear,
                month,
                tabLabel: `${month}월`,
                listTitle: `${month}월`,
                anchorId: `year${selectedYear}-month${month}`,
                dataYear: String(selectedYear).slice(-2),
            };
        });

        const nextYearMonths = [1, 2].map((month) => ({
            key: `${nextYear}-${month}`,
            year: nextYear,
            month,
            tabLabel: `${shortNextYear}.${month}월`,
            listTitle: `${nextYear}년 / ${month}월`,
            anchorId: `year${nextYear}-month${month}`,
            dataYear: shortNextYear,
        }));

        return [...currentYearMonths, ...nextYearMonths];
    }, [selectedYear]);

    // "연도-월" -> "날짜(요일)" -> 일정 배열 형태로 그룹핑
    const groupedByMonthAndDay = useMemo(() => {
        const map = new Map<string, Map<string, ScheduleItem[]>>();
        const scheduleList = Array.isArray(schedules) ? schedules : [];

        for (const item of scheduleList) {
            const { year, month, dayLabel } = parseDateParts(item.startDate);
            const monthKey = `${year}-${month}`;

            if (!map.has(monthKey)) {
                map.set(monthKey, new Map<string, ScheduleItem[]>());
            }
            const dayMap = map.get(monthKey)!;
            if (!dayMap.has(dayLabel)) {
                dayMap.set(dayLabel, []);
            }
            dayMap.get(dayLabel)!.push(item);
        }

        return map;
    }, [schedules]);

    const handlePrevYear = () => {
        const prev = selectedYear - 1;
        setSelectedYear(prev);
        setActiveMonthKey(`${prev}-3`);
    };

    const handleNextYear = () => {
        const next = selectedYear + 1;
        setSelectedYear(next);
        setActiveMonthKey(`${next}-3`);
    };

    return (
        <div className="bn-list-schedule">
            <div className="b-schedule-month-box">
                <ul>
                    <li className="b-schedule-year">
                        <button
                            type="button"
                            className="b-cal-prev-button"
                            title="이전 연도 보기"
                            onClick={handlePrevYear}
                        >
                            <span>이전 연도 보기</span>
                        </button>
                        <p>
                            <span>{selectedYear}</span>
                        </p>
                        <button
                            type="button"
                            className="b-cal-next-button"
                            title="다음 연도 보기"
                            onClick={handleNextYear}
                        >
                            <span>다음 연도 보기</span>
                        </button>
                    </li>
                    {monthTabs.map((tab) => {
                        const isActive = activeMonthKey === tab.key;
                        return (
                            <li key={tab.key} className={isActive ? "active" : undefined}>
                                <a
                                    href={`#${tab.anchorId}`}
                                    data-year={tab.dataYear}
                                    data-month={tab.month}
                                    title="탭"
                                    className="tab-month-item"
                                    onClick={() => setActiveMonthKey(tab.key)}
                                >
                                    {tab.tabLabel}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="b-schedule-list-box">
                {isLoading && <p>학사일정을 불러오는 중입니다...</p>}
                {isError && (
                    <p>
                        {error instanceof Error
                            ? error.message
                            : "학사일정을 불러오지 못했습니다."}
                    </p>
                )}

                {!isLoading &&
                    !isError &&
                    monthTabs.map((tab) => {
                        const dayMap = groupedByMonthAndDay.get(tab.key);
                        const dayEntries = dayMap ? Array.from(dayMap.entries()) : [];
                        const isActiveMonth = activeMonthKey === tab.key;

                        return (
                            <div
                                key={tab.key}
                                id={tab.anchorId}
                                className={isActiveMonth ? "active" : undefined}
                            >
                                <p>{tab.listTitle}</p>
                                <div>
                                    {dayEntries.length > 0 ? (
                                        dayEntries.map(([dayLabel, items]) => (
                                            <div key={dayLabel}>
                                                <p>{dayLabel}</p>
                                                <ul>
                                                    {items.map((item) => (
                                                        <li key={item.id}>
                                                            {item.title}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))
                                    ) : (
                                        <div>
                                            <p>-</p>
                                            <ul>
                                                <li>일정없음</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
            </div>

            <BoardButton mode="list" align="right" basePath="/academic/schedule" />
        </div>
    );
}