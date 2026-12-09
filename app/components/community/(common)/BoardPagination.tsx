"use client";

import { BoardPaginationProps } from "@/app/types/board";

export default function BoardPagination({
    currentPage,
    totalCount,
    pageSize = 10,
    onPageChange,
}: BoardPaginationProps) {
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    const handleMovePage = (page: number) => {
        if (page < 1 || page > totalPages || page === currentPage) return;
        onPageChange(page);
    };

    return (
        <div className="b-paging">
            <div className="b-paging-wrap">
                <ul>
                    <li className="first pager">
                        <a
                            href="#none"
                            title="첫 페이지로 이동하기"
                            onClick={(e) => {
                                e.preventDefault();
                                handleMovePage(1);
                            }}
                        >
                            <span className="hide">첫 페이지로 이동하기</span>
                        </a>
                    </li>
                    <li className="prev pager">
                        <a
                            href="#none"
                            title="이전 페이지로 이동하기"
                            onClick={(e) => {
                                e.preventDefault();
                                handleMovePage(currentPage - 1);
                            }}
                        >
                            <span className="hide">이전 페이지로 이동하기</span>
                        </a>
                    </li>
                    {pages.map((page) => (
                        <li key={page}>
                            <a
                                href="#none"
                                className={currentPage === page ? "active" : ""}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleMovePage(page);
                                }}
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                    <li className="next pager">
                        <a
                            href="#none"
                            title="다음 페이지로 이동하기"
                            onClick={(e) => {
                                e.preventDefault();
                                handleMovePage(currentPage + 1);
                            }}
                        >
                            <span className="hide">다음 페이지로 이동하기</span>
                        </a>
                    </li>
                    <li className="last pager">
                        <a
                            href="#none"
                            title="마지막 페이지로 이동하기"
                            onClick={(e) => {
                                e.preventDefault();
                                handleMovePage(totalPages);
                            }}
                        >
                            <span className="hide">마지막 페이지로 이동하기</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}