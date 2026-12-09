"use client";

import { useState } from "react";
import BoardList from "@/app/components/community/BoardList";
import { useBoardList } from "@/app/hooks/useBoard";

export default function NoticeListPage() {
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);
    const [searchType, setSearchType] = useState("all");
    const [keyword, setKeyword] = useState("");

    const { data, isLoading, isError } = useBoardList({
        boardType: "NOTICE",
        page,
        perPage,
        searchType,
        keyword,
    });

    if (isLoading) return <div>불러오는 중...</div>;
    if (isError) return <div>목록을 불러오지 못했습니다.</div>;

    return (
        <BoardList
            boardListType="common"
            basePath="/community/notice"
            posts={data?.data ?? []}
            totalCount={data?.pagination?.totalCount ?? 0}
            currentPage={page}
            pageSize={perPage}
            onPageChange={setPage}
            onSearch={(nextSearchType, nextKeyword) => {
                setSearchType(nextSearchType);
                setKeyword(nextKeyword);
                setPage(1);
            }}
        />
    );
}