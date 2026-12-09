"use client";

import Link from "next/link";
import { BoardItem } from "@/app/types/board";
import { isNewPost } from "@/app/utils/board";

const DEFAULT_THUMB = "/assets/images/common/img-board-img01.png";

interface BoardImgListProps {
    posts?: BoardItem[];
    basePath?: string;
}

export default function BoardImgList({
    posts = [],
    basePath = "/community/gallery",
}: BoardImgListProps) {
    if (!posts || posts.length === 0) {
        return (
            <div className="bn-list-img">
                <p className="b-empty">등록된 게시글이 없습니다.</p>
            </div>
        );
    }

    return (
        <div className="bn-list-img">
            <ul>
                {posts.map((post, idx) => {
                    const thumbSrc = post.thumbUrl || DEFAULT_THUMB;
                    const detailHref = `${basePath}/${post.id}`;
                    const checkboxId = `article-${post.id ?? idx}`;

                    return (
                        <li key={post.id ?? idx}>
                            <div className="b-box01">
                                <div className="b-img-box">
                                    <Link href={detailHref} className="img-ratio">
                                        <img src={thumbSrc} alt={post.title || ""} />
                                    </Link>
                                </div>
                            </div>
                            <div className="b-box02">
                                <div className="b-title-box">
                                    <Link href={detailHref} className="b-title" title="바로가기">
                                        {post.title}
                                    </Link>
                                    {isNewPost(post.createdAt) && (
                                        <span className="b-new">
                                            N<span className="hide">신규게시글</span>
                                        </span>
                                    )}
                                </div>
                                <div className="b-info-box">
                                    <div>
                                        <ul>
                                            <li className="b-writer">{post.writer}</li>
                                            <li className="b-hit">{post.viewCount ?? 0}</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <ul>
                                            <li className="b-date">
                                                {post.createdAt ? post.createdAt.slice(0, 10) : ""}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}