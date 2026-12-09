"use client";

import { useState } from "react";
import BoardList from "@/app/components/community/BoardList";
import { useBoardList, useDeleteBoard } from "@/app/hooks/useBoard";

export default function FaqListPage() {
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);
    const [searchType, setSearchType] = useState("all");
    const [keyword, setKeyword] = useState("");

    const { data, isLoading, isError } = useBoardList({
        boardType: "FAQ",
        page,
        perPage,
        searchType,
        keyword,
    });

    const deleteMutation = useDeleteBoard();

    const handleDelete = (id: string | number) => {
        if (deleteMutation.isPending) return;
        if (!window.confirm("FAQ를 삭제하시겠습니까?")) return;

        const currentItemsCount = data?.data?.length ?? 0;

        deleteMutation.mutate(id, {
            onSuccess: () => {
                if (currentItemsCount === 1 && page > 1) {
                    setPage((prev) => prev - 1);
                }
            },
            onError: (error: Error) => {
                alert(error.message);
            },
        });
    };

    if (isLoading) return <div>불러오는 중...</div>;
    if (isError) return <div>목록을 불러오지 못했습니다.</div>;

    return (
        <BoardList
            boardListType="faq"
            basePath="/community/faq"
            posts={data?.data ?? []}
            totalCount={data?.pagination?.totalCount ?? 0}
            currentPage={page}
            pageSize={perPage}
            onPageChange={setPage}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
            onSearch={(nextSearchType, nextKeyword) => {
                setSearchType(nextSearchType);
                setKeyword(nextKeyword);
                setPage(1);
            }}
        />
    );
}