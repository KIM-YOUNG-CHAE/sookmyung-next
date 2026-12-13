"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import BoardButton from "@/app/components/community/(common)/BoardButton";
import { useDeleteSchedule, useSaveSchedule, useScheduleList } from "@/app/hooks/useSchedule";
import {
    SCHEDULE_TARGET_MONTHS,
    SCHEDULE_YEAR_OPTIONS,
    ScheduleRowInput,
} from "@/app/types/schedule";
import { createScheduleRow } from "@/app/utils/schedule";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

const formatDateToYmd = (date: Date | null): string => {
    if (!date) return "";
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};

const parseYmdToDate = (value?: string): Date | null => {
    if (!value) return null;
    const [y, m, d] = value.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
};

function getMonthFromDate(dateStr: string): number {
    const month = Number(dateStr.split("-")[1]);
    return month ? month : 3;
}

export default function ScheduleWrite() {
    const router = useRouter();
    const { mutateAsync: createSchedule, isPending: isCreating } = useSaveSchedule();
    const { mutateAsync: deleteSchedule, isPending: isDeleting } = useDeleteSchedule();

    const [selectedYear, setSelectedYear] = useState<string>("2026");
    const [rows, setRows] = useState<ScheduleRowInput[]>([]);
    const [deletedScheduleIds, setDeletedScheduleIds] = useState<number[]>([]);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [isSavingAll, setIsSavingAll] = useState<boolean>(false);

    const numericYear = selectedYear ? Number(selectedYear) : undefined;
    const { data: existingSchedules = [], isLoading: isLoadingSchedules } = useScheduleList({
        year: numericYear,
    });

    useEffect(() => {
        setDeletedScheduleIds([]);
        if (!Array.isArray(existingSchedules) || existingSchedules.length === 0) {
            setRows([]);
            return;
        }

        const mappedRows = existingSchedules.map((item) =>
            createScheduleRow(getMonthFromDate(item.startDate), {
                scheduleId: item.id,
                startDate: item.startDate ? item.startDate.slice(0, 10) : "",
                endDate: item.endDate ? item.endDate.slice(0, 10) : "",
                detail: item.title ? item.title : item.content ? item.content : "",
            })
        );
        setRows(mappedRows);
    }, [existingSchedules, selectedYear]);

    const rowsByMonth = useMemo(() => {
        const map = new Map<number, ScheduleRowInput[]>();
        for (const month of SCHEDULE_TARGET_MONTHS) {
            map.set(month, []);
        }
        for (const row of rows) {
            const list = map.get(row.month);
            if (list) {
                list.push(row);
            } else {
                map.set(row.month, [row]);
            }
        }
        return map;
    }, [rows]);

    const handleAddRow = (month: number) => {
        setRows((prev) => [...prev, createScheduleRow(month)]);
    };

    const handleRemoveRow = (row: ScheduleRowInput) => {
        if (row.scheduleId) {
            setDeletedScheduleIds((prev) =>
                prev.includes(row.scheduleId!) ? prev : [...prev, row.scheduleId!]
            );
        }
        setRows((prev) => prev.filter((item) => item.id !== row.id));
    };

    const handleChangeRow = (
        rowId: string,
        field: keyof Pick<ScheduleRowInput, "startDate" | "endDate" | "detail">,
        value: string
    ) => {
        setRows((prev) =>
            prev.map((item) => (item.id === rowId ? { ...item, [field]: value } : item))
        );
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage("");

        if (!selectedYear) {
            setErrorMessage("년도를 선택해 주세요.");
            return;
        }

        const validRows = rows.filter(
            (row) => row.startDate.trim() !== "" && row.detail.trim() !== ""
        );

        if (validRows.length === 0 && deletedScheduleIds.length === 0) {
            setErrorMessage("추가하거나 수정할 일정의 시작일과 내용을 입력해 주세요.");
            return;
        }

        setIsSavingAll(true);
        try {
            for (const id of deletedScheduleIds) {
                await deleteSchedule(id);
            }

            for (const row of validRows) {
                const payload = {
                    title: row.detail.trim(),
                    content: row.detail.trim(),
                    startDate: row.startDate.trim(),
                    endDate: row.endDate.trim() ? row.endDate.trim() : row.startDate.trim(),
                    category: "학교일정",
                };

                if (row.scheduleId) {
                    const res = await fetch(`${BACKEND_URL}/schedules/${row.scheduleId}`, {
                        method: "PUT",
                        credentials: "include",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload),
                    });
                    if (!res.ok) {
                        throw new Error("기존 학사일정 수정에 실패했습니다.");
                    }
                } else {
                    await createSchedule(payload);
                }
            }

            router.push("/academic/schedule");
        } catch (err) {
            setErrorMessage(
                err instanceof Error ? err.message : "학사일정 저장 중 오류가 발생했습니다."
            );
        } finally {
            setIsSavingAll(false);
        }
    };

    const isBusy = isCreating || isDeleting || isSavingAll;

    return (
        <div className="bn-write-schedule">
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <legend className="hide">학사일정 작성</legend>

                    <div className="b-sche-year-box">
                        <div className="b-title-box">
                            <label htmlFor="wr-year">년도 선택</label>
                            <span className="b-wr-required">*</span>
                        </div>
                        <div className="b-con-box">
                            <select
                                className="b-select"
                                id="wr-year"
                                name="wr-type-name"
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(e.target.value)}
                            >
                                <option value="">선택</option>
                                {SCHEDULE_YEAR_OPTIONS.map((year) => (
                                    <option key={year} value={String(year)}>
                                        {year}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {isLoadingSchedules && <p>기존 학사일정을 불러오는 중입니다...</p>}

                    {SCHEDULE_TARGET_MONTHS.map((month) => {
                        const monthRows = rowsByMonth.get(month) ? rowsByMonth.get(month)! : [];
                        return (
                            <div key={month} className="b-sche-month-box">
                                <p className="b-month-title">{month}월</p>

                                {monthRows.map((row) => {
                                    const startId = `wr-sche-start-dt-${row.id}`;
                                    const endId = `wr-sche-end-dt-${row.id}`;
                                    const detailId = `wr-detail-${row.id}`;
                                    const startDateObj = parseYmdToDate(row.startDate);
                                    const endDateObj = parseYmdToDate(row.endDate);

                                    return (
                                        <div key={row.id}>
                                            <div className="b-title-box">
                                                <p>시작일~종료일</p>
                                                <span className="b-wr-required">*</span>
                                            </div>
                                            <div className="b-con-box">
                                                <div>
                                                    <label className="hide" htmlFor={startId}>
                                                        공지시작일
                                                    </label>
                                                    <DatePicker
                                                        id={startId}
                                                        selected={startDateObj}
                                                        onChange={(date: Date | null) =>
                                                            handleChangeRow(
                                                                row.id,
                                                                "startDate",
                                                                formatDateToYmd(date)
                                                            )
                                                        }
                                                        dateFormat="yyyy-MM-dd"
                                                        placeholderText="0000-00-00"
                                                        className="b-input datepicker"
                                                    />
                                                </div>
                                                <span>~</span>
                                                <div>
                                                    <label className="hide" htmlFor={endId}>
                                                        공지종료일
                                                    </label>
                                                    <DatePicker
                                                        id={endId}
                                                        selected={endDateObj}
                                                        minDate={startDateObj ? startDateObj : undefined}
                                                        onChange={(date: Date | null) =>
                                                            handleChangeRow(
                                                                row.id,
                                                                "endDate",
                                                                formatDateToYmd(date)
                                                            )
                                                        }
                                                        dateFormat="yyyy-MM-dd"
                                                        placeholderText="0000-00-00"
                                                        className="b-input datepicker"
                                                    />
                                                </div>
                                                <div className="b-detail-box">
                                                    <label htmlFor={detailId} className="hide">
                                                        내용
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="b-input"
                                                        id={detailId}
                                                        name="wr-detail-name"
                                                        placeholder="내용을 입력해주세요"
                                                        value={row.detail}
                                                        onChange={(e) =>
                                                            handleChangeRow(row.id, "detail", e.target.value)
                                                        }
                                                    />
                                                </div>
                                                <button
                                                    className="b-sche-del"
                                                    type="button"
                                                    onClick={() => handleRemoveRow(row)}
                                                >
                                                    삭제
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}

                                <div className="b-sche-btn-box">
                                    <span>* 항목 추가 시, 추가 버튼을 눌러 주시기 바랍니다.</span>
                                    <a
                                        className="b-btn-add"
                                        href="#none"
                                        title="추가"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleAddRow(month);
                                        }}
                                    >
                                        추가
                                    </a>
                                </div>
                            </div>
                        );
                    })}

                    {errorMessage && <p className="b-error-msg">{errorMessage}</p>}
                </fieldset>

                <BoardButton mode="write" align="center" basePath="/academic/schedule" />
            </form>
            {isBusy && <p>저장 중입니다...</p>}
        </div>
    );
}