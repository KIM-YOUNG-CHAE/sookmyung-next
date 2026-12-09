"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiErrorResponse, ApiResponse } from "@/app/types/api-common";
import {
    BoardItem,
    BoardListResponse,
    BoardSavePayload,
    BoardType,
} from "@/app/types/board";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

interface UseBoardListParams {
    boardType: BoardType;
    page: number;
    perPage: number;
    searchType: string;
    keyword: string;
    category?: string
}

// 목록 조회
export function useBoardList({
    boardType,
    page,
    perPage,
    searchType,
    keyword,
    category,
}: UseBoardListParams) {
    return useQuery({
        queryKey: ["boards", boardType, page, perPage, searchType, keyword, category],
        queryFn: async () => {
            const params = new URLSearchParams({
                boardType,
                page: String(page),
                perPage: String(perPage),
            });
            if (category && category !== "all" && category !== "전체") {
                params.set("category", category);
            }
            if (keyword.trim()) {
                params.set("searchType", searchType);
                params.set("keyword", keyword.trim());
            }

            const res = await fetch(`${BACKEND_URL}/boards?${params.toString()}`, {
                credentials: "include",
            });
            if (!res.ok) throw new Error("게시글 목록 조회에 실패했습니다.");

            const json: ApiResponse<BoardListResponse> = await res.json();
            return json.data;
        },
    });
}

// 상세 조회
export function useBoardDetail(id?: string, enabled = true) {
    return useQuery({
        queryKey: ["boardDetail", id],
        enabled: Boolean(id) && enabled,
        queryFn: async () => {
            const res = await fetch(`${BACKEND_URL}/boards/${id}`, {
                credentials: "include",
            });
            if (!res.ok) throw new Error("게시글 상세 조회에 실패했습니다.");

            const json: ApiResponse<BoardItem> = await res.json();
            return json.data;
        },
    });
}

// 등록 / 수정
export function useSaveBoard(editId?: string | null) {
    const queryClient = useQueryClient();
    const isEditMode = Boolean(editId);

    return useMutation({
        mutationFn: async (payload: BoardSavePayload) => {
            const url = isEditMode
                ? `${BACKEND_URL}/boards/${editId}`
                : `${BACKEND_URL}/boards`;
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
                    err.message ||
                        (isEditMode ? "게시글 수정에 실패했습니다." : "게시글 등록에 실패했습니다.")
                );
            }

            const json: ApiResponse<BoardItem> = await res.json();
            return json.data;
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["boards"] });
            if (editId) {
                await queryClient.invalidateQueries({ queryKey: ["board", editId] });
            }
        },
    });
}

// 삭제
export function useDeleteBoard() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string | number) => {
            const res = await fetch(`${BACKEND_URL}/boards/${id}`, {
                method: "DELETE",
                credentials: "include",
            });
            if (!res.ok) {
                const err: ApiErrorResponse = await res.json();
                throw new Error(err.message || "게시글 삭제에 실패했습니다.");
            }
            return res.json();
        },
        onSuccess: async (_data, id) => {
            await queryClient.invalidateQueries({ queryKey: ["boards"] });
            queryClient.removeQueries({ queryKey: ["board", id] });
        },
    });
}