"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiErrorResponse, ApiResponse } from "@/app/types/api-common";
import {
    ScheduleItem,
    ScheduleSavePayload,
    UseScheduleListParams,
} from "@/app/types/schedule";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function extractScheduleArray(rawData: unknown): ScheduleItem[] {
    if (Array.isArray(rawData)) {
        return rawData;
    }
    if (rawData && typeof rawData === "object") {
        const obj = rawData as {
            data?: ScheduleItem[];
            items?: ScheduleItem[];
            schedules?: ScheduleItem[];
            list?: ScheduleItem[];
        };
        return obj.data
            ? obj.data
            : obj.items
              ? obj.items
              : obj.schedules
                ? obj.schedules
                : obj.list
                  ? obj.list
                  : [];
    }
    return [];
}

// 목록 조회
export function useScheduleList({
    year,
    month,
    category,
}: UseScheduleListParams = {}) {
    return useQuery({
        queryKey: ["schedules", year, month, category],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (year !== undefined) params.set("year", String(year));
            if (month !== undefined) params.set("month", String(month));
            if (category && category !== "all" && category !== "전체") {
                params.set("category", category);
            }

            const queryString = params.toString();
            const url = queryString
                ? `${BACKEND_URL}/schedules?${queryString}`
                : `${BACKEND_URL}/schedules`;

            const res = await fetch(url, {
                credentials: "include",
            });
            if (!res.ok) throw new Error("학사일정 목록 조회에 실패했습니다.");

            const json: ApiResponse<unknown> = await res.json();
            return extractScheduleArray(json.data);
        },
    });
}

// 상세 조회
export function useScheduleDetail(id?: number | string, enabled = true) {
    return useQuery({
        queryKey: ["scheduleDetail", id],
        enabled: Boolean(id) && enabled,
        queryFn: async () => {
            const res = await fetch(`${BACKEND_URL}/schedules/${id}`, {
                credentials: "include",
            });
            if (!res.ok) throw new Error("학사일정 상세 조회에 실패했습니다.");

            const json: ApiResponse<ScheduleItem> = await res.json();
            return json.data;
        },
    });
}

// 등록 / 수정
export function useSaveSchedule(editId?: number | string | null) {
    const queryClient = useQueryClient();
    const isEditMode = Boolean(editId);

    return useMutation({
        mutationFn: async (payload: ScheduleSavePayload) => {
            const url = isEditMode
                ? `${BACKEND_URL}/schedules/${editId}`
                : `${BACKEND_URL}/schedules`;
            const method = isEditMode ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const err: ApiErrorResponse = await res.json();
                throw new Error(
                    err.message
                        ? err.message
                        : isEditMode
                          ? "학사일정 수정에 실패했습니다."
                          : "학사일정 등록에 실패했습니다."
                );
            }

            const json: ApiResponse<ScheduleItem> = await res.json();
            return json.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["schedules"] });
            if (editId) {
                await queryClient.invalidateQueries({ queryKey: ["scheduleDetail", editId] });
            }
        },
    });
}

// 삭제
export function useDeleteSchedule() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number | string) => {
            const res = await fetch(`${BACKEND_URL}/schedules/${id}`, {
                method: "DELETE",
                credentials: "include",
            });
            if (!res.ok) {
                const err: ApiErrorResponse = await res.json();
                throw new Error(err.message ? err.message : "학사일정 삭제에 실패했습니다.");
            }
            return res.json();
        },
        onSuccess: async (_data, id) => {
            await queryClient.invalidateQueries({ queryKey: ["schedules"] });
            queryClient.removeQueries({ queryKey: ["scheduleDetail", id] });
        },
    });
}