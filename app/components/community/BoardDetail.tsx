"use client";

import Link from "next/link";
import BoardButton from "./(common)/BoardButton";
import useAuthStore from "@/app/stores/useAuthStore";
import { BoardDetailProps } from "@/app/types/board";
import { isNewPost } from "@/app/utils/board";

export default function BoardDetail({
    id,
    basePath = "/community/notice",
    post,
    onDelete,
}: BoardDetailProps) {
    const member = useAuthStore((state) => state.member);

    const canEdit = Boolean(
        member?.id != null &&
        post?.memberId != null &&
        member.id === post.memberId
    );

    const getOriginalImageUrl = (url?: string | null): string => {
        return url ? url.replace(/\/t_([^/]+)$/, "/$1") : "";
    };


    return (
        <div className="content-box">
            <div className="bn-view-common">
                <div className="b-main-box">
                    <div className="b-top-box">
                        <div className="b-title-box">
                            {post?.topNoticeYn && <span className="b-notice">[공지]</span>}
                            <span className="b-title">{post?.title ?? ""}</span>
                            {isNewPost(post?.createdAt) && <span className="b-new">N</span>}
                        </div>
                        <div className="b-etc-box">
                            <ul>
                                <li className="b-date-box">
                                    <span>작성일</span>
                                    <span>{post?.createdAt ? post.createdAt.slice(0, 10) : ""}</span>
                                </li>
                                <li className="b-hit-box">
                                    <span>조회수</span>
                                    <span>{post?.viewCount ?? 0}</span>
                                </li>
                                <li className="b-writer-box">
                                    <span>작성자</span>
                                    <span>{post?.writer ?? ""}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="b-content-box">
                        {post?.thumbUrl ? (
                            <div className="b-img-view">
                                <img
                                    src={getOriginalImageUrl(post.thumbUrl) || undefined}
                                    alt={post?.title ?? "게시글 이미지"}
                                />
                            </div>
                        ) : null}
                        <pre>{post?.content ?? ""}</pre>
                    </div>
                </div>

                <div className="b-pager-box">
                    <div>
                        <p>이전글</p>
                        <p>
                            {post?.prevPost ? (
                                <Link href={`${basePath}/${post.prevPost.id}`} title="이전글보기">
                                    {post.prevPost.title}
                                </Link>
                            ) : (
                                <span>이전글이 없습니다.</span>
                            )}
                        </p>
                    </div>
                    <div>
                        <p>다음글</p>
                        <p>
                            {post?.nextPost ? (
                                <Link href={`${basePath}/${post.nextPost.id}`} title="다음글보기">
                                    {post.nextPost.title}
                                </Link>
                            ) : (
                                <span>다음글이 없습니다.</span>
                            )}
                        </p>
                    </div>
                </div>
            </div>

            <BoardButton
                mode="detail"
                align="right"
                basePath={basePath}
                id={id}
                canEdit={canEdit}
                onDelete={onDelete}
            />
        </div>
    );
}