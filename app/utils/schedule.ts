import { ScheduleRowInput } from "@/app/types/schedule";

let extraRowSeq = 1;

export function createScheduleRow(
    month: number,
    initial?: Partial<Omit<ScheduleRowInput, "id" | "month">>
): ScheduleRowInput {
    extraRowSeq += 1;
    return {
        id: initial?.scheduleId ? `db-${initial.scheduleId}` : `${month}-new-${extraRowSeq}`,
        scheduleId: initial?.scheduleId,
        month,
        startDate: initial?.startDate ? initial.startDate : "",
        endDate: initial?.endDate ? initial.endDate : "",
        detail: initial?.detail ? initial.detail : "",
    };
}
