"use client";

import { useState } from "react";
import BoardList from "@/app/components/community/BoardList";
import { DEFAULT_SEARCH_TYPE, NEWS_CATEGORIES } from "@/app/constants/board";
import { useBoardList } from "@/app/hooks/useBoard";

export default function NewsListPage() {
    const [page, setPage] = useState(1);
    const perPage = 12;
    const [category, setCategory] = useState("all");
    const [searchType, setSearchType] = useState("all");
    const [keyword, setKeyword] = useState("");

    const { data, isLoading, isError } = useBoardList({
        boardType: "NEWS",
        page,
        perPage,
        category: category === "all" ? undefined : category,
        searchType,
        keyword,
    });

    const handleSelectCategory = (nextCategory: string) => {
        setCategory(nextCategory);
        setPage(1);
    };


    if (isLoading) return <div>불러오는 중...</div>;
    if (isError) return <div>목록을 불러오지 못했습니다.</div>;

    return (
        <BoardList
            boardListType="img"
            basePath="/community/news"
            posts={data?.data ?? []}
            totalCount={data?.pagination?.totalCount ?? 0}
            currentPage={page}
            pageSize={perPage}
            hasCategory={true}
            currentCategory={category}
            onSelectCategory={handleSelectCategory}
            hasSearch={true}
            categories={NEWS_CATEGORIES}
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