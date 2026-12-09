"use client";

import { useState } from "react";
import BoardList from "@/app/components/community/BoardList";
import { DEFAULT_SEARCH_TYPE } from "@/app/constants/board";
import { useBoardList } from "@/app/hooks/useBoard";

export default function GalleryListPage() {
    const [page, setPage] = useState(1);
    const [perPage] = useState(12);
    const [searchType, setSearchType] = useState("all");
    const [keyword, setKeyword] = useState("");

    const { data, isLoading, isError } = useBoardList({
        boardType: "GALLERY",
        page,
        perPage,
        searchType,
        keyword,
    });

    if (isLoading) return <div>불러오는 중...</div>;
    if (isError) return <div>목록을 불러오지 못했습니다.</div>;

    return (
        <BoardList
            boardListType="img"
            basePath="/community/gallery"
            posts={data?.data ?? []}
            totalCount={data?.pagination?.totalCount ?? 0}
            currentPage={page}
            pageSize={perPage}
            hasCategory={false}
            hasSearch={true}
            searchOptions={DEFAULT_SEARCH_TYPE}
            onPageChange={setPage}
            onSearch={(nextSearchType, nextKeyword) => {
                setSearchType(nextSearchType);
                setKeyword(nextKeyword);
                setPage(1);
            }}
        />
    );
}