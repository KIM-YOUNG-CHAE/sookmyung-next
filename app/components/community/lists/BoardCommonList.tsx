"use client";

import Link from "next/link";
import { isTopNoticeActive } from "@/app/utils/notice";
import { BoardCommonListProps } from "@/app/types/board";
import { isNewPost } from "@/app/utils/board";

export default function BoardCommonList({
    posts = [],
    basePath = "/community/notice",
    currentPage = 1,
    pageSize = 10,
    totalCount,
}: BoardCommonListProps) {
    const safePosts = Array.isArray(posts) ? posts : [];
    const total = totalCount ?? safePosts.length;
    const startIndex = (currentPage - 1) * pageSize;

    return (
        <div className="bn-list-common">
            <table>
                <caption className="hide">일반게시판(기본형)</caption>
                <colgroup>
                    <col className="b-col8" />
                    <col className="b-col-auto" />
                    <col className="b-col12" />
                    <col className="b-col12" />
                    <col className="b-col8" />
                </colgroup>
                <thead>
                    <tr>
                        <th scope="col">번호</th>
                        <th scope="col">제목</th>
                        <th scope="col">작성자</th>
                        <th scope="col">등록일</th>
                        <th scope="col">조회수</th>
                    </tr>
                </thead>
                <tbody>
                    {safePosts.length === 0 ? (
                        <tr>
                            <td colSpan={5}>등록된 게시글이 없습니다.</td>
                        </tr>
                    ) : (
                        safePosts.map((post, idx) => {
                            const isActiveNotice = isTopNoticeActive(
                                post.topNoticeYn,
                                post.noticeEndDt
                            );
                            const displayNumber = total - (startIndex + idx);

                            return (
                                <tr
                                    key={post.id}
                                    className={isActiveNotice ? "b-top-box" : ""}
                                >
                                    <td className="b-num-box">
                                        {isActiveNotice ? (
                                            <span className="b-notice">공지</span>
                                        ) : (
                                            <span>{Math.max(1, displayNumber)}</span>
                                        )}
                                    </td>
                                    <td className="b-td-title">
                                        <div className="b-title-box">
                                            <Link href={`${basePath}/${post.id}`} title="자세히 보기">
                                                <span className="b-title">{post.title}</span>
                                            </Link>
                                            <div className="b-etc-box">
                                                <p>{isNewPost(post.createdAt) && <span className="b-new">N</span>}</p>
                                            </div>
                                            <div className="b-m-con">
                                                <span className="b-writer">{post.writer}</span>
                                                <span className="b-date">{post.createdAt?.slice(0, 10)}</span>
                                                <span className="b-hit">{post.viewCount ?? 0}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{post.writer}</td>
                                    <td>{post.createdAt?.slice(0, 10)}</td>
                                    <td>{post.viewCount ?? 0}</td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}