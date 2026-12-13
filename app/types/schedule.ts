export interface ScheduleItem {
    id: number;
    title: string;
    content?: string | null;
    startDate: string; // "YYYY-MM-DD"
    endDate?: string | null; // "YYYY-MM-DD"
    category?: string | null;
    memberId: number;
    createdAt: string;
    updatedAt: string;
}

export interface ScheduleSavePayload {
    title: string;
    content?: string;
    startDate: string;
    endDate?: string;
    category?: string;
}

export interface UseScheduleListParams {
    year?: number;
    month?: number;
    category?: string;
}

export interface ScheduleRowInput {
    id: string;
    scheduleId?: number; // DB에 이미 있는 일정이면 수정용 id를 들고 있게 함
    month: number;
    startDate: string;
    endDate: string;
    detail: string;
}

export const SCHEDULE_TARGET_MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export const SCHEDULE_YEAR_OPTIONS = [2026, 2027, 2028] as const;