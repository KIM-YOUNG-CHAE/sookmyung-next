"use client";

import { useState } from "react";
import BoardCategory from "./(common)/BoardCategory";
import BoardSearch from "./(common)/BoardSearch";
import BoardPagination from "./(common)/BoardPagination";
import BoardButton from "./(common)/BoardButton";
import BoardCommonList from "./lists/BoardCommonList";
import BoardFaqList from "./lists/BoardFaqList";
import BoardImgList from "./lists/BoardImgList";
import { BoardListProps } from "@/app/types/board";

export default function BoardList({
    boardListType,
    basePath = "/community/notice",
    posts = [],
    hasCategory = false,
    hasSearch = true,
    categories = [],
    currentCategory = "all",
    onSelectCategory,
    searchOptions = [
        { id: "all", option: "전체" },
        { id: "title", option: "제목" },
        { id: "writer", option: "작성자" },
    ],
    currentPage = 1,
    totalCount = 0,
    pageSize = 10,
    onPageChange,
    onSearch,
    onDelete,
    isDeleting = false,
}: BoardListProps) {
    const [currentSearch, setCurrentSearch] = useState<string>("all");

    const handlePageChange = (nextPage: number) => {
        if (onPageChange) {
            onPageChange(nextPage);
        }
    };

    const handleSearchSubmit = (keyword: string) => {
        if (onSearch) {
            onSearch(currentSearch, keyword);
        }
    };

    const renderList = () => {
        switch (boardListType) {
            case "faq":
                return (
                    <BoardFaqList
                        posts={posts}
                        basePath={basePath}
                        onDelete={onDelete}
                        isDeleting={isDeleting}
                    />
                );
            case "img":
                return (
                    <BoardImgList
                        posts={posts}
                        basePath={basePath}
                    />
                );
            default:
                return (
                    <BoardCommonList
                        posts={posts}
                        basePath={basePath}
                        currentPage={currentPage}
                        pageSize={pageSize}
                        totalCount={totalCount}
                    />
                );
        }
    };

    return (
        <div className="content-box">
            {/* 카테고리 */}
            {hasCategory && categories.length > 0 && (
                <BoardCategory
                    categories={categories}
                    currentCategory={currentCategory}
                    onSelectCategory={(id) => {
                        onSelectCategory?.(id);
                        handlePageChange(1);
                    }}
                />
            )}

            {/* 검색 */}
            {hasSearch && searchOptions.length > 0 && (
                <BoardSearch
                    searchCategory={searchOptions}
                    currentSearch={currentSearch}
                    onSelectSearch={(id) => setCurrentSearch(id)}
                    onSearch={handleSearchSubmit}
                />
            )}

            {/* 리스트 */}
            {renderList()}

            {/* 페이징 */}
            <BoardPagination
                currentPage={currentPage}
                totalCount={totalCount}
                pageSize={pageSize}
                onPageChange={handlePageChange}
            />

            {/* 버튼 */}
            <BoardButton mode="list" align="right" basePath={basePath} />
        </div>
    );
}