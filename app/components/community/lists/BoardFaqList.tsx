"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { BoardFaqListProps } from "@/app/types/board";
import useAuthStore from "@/app/stores/useAuthStore";

export default function BoardFaqList({
    posts,
    basePath = "/community/faq",
    onDelete,
    isDeleting = false,
}: BoardFaqListProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [openMaxHeight, setOpenMaxHeight] = useState<number>(0);
    const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const member = useAuthStore((state) => state.member);

    useEffect(() => {
        setActiveIndex(null);
        setOpenMaxHeight(0);
    }, [posts]);

    useEffect(() => {
        if (activeIndex === null) {
            setOpenMaxHeight(0);
            return;
        }

        const updateHeight = () => {
            const el = answerRefs.current[activeIndex];
            if (el) {
                setOpenMaxHeight(el.scrollHeight + 16);
            }
        };

        updateHeight();
        window.addEventListener("resize", updateHeight);
        return () => window.removeEventListener("resize", updateHeight);
    }, [activeIndex, posts, isAuthenticated, member]);

    const handleToggle = (index: number) => {
        setActiveIndex((prev) => (prev === index ? null : index));
    };

    if (!posts || posts.length === 0) {
        return (
            <div className="bn-list-faq">
                <div className="b-faq-list-wrap">
                    <div className="b-faq-list-box">
                        <p className="b-empty">등록된 FAQ가 없습니다.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bn-list-faq">
            <div className="b-faq-list-wrap">
                <div className="b-faq-list-box">
                    <ul>
                        {posts.map((post, index) => {
                            const isOpen = activeIndex === index;
                            const canEdit = Boolean(
                                isAuthenticated &&
                                member?.id != null &&
                                post.memberId != null &&
                                member.id === post.memberId
                            );

                            return (
                                <li key={post.id} className={isOpen ? "active" : ""}>
                                    <div className="b-faq-item">
                                        <a
                                            className="b-faq-question"
                                            href="#none"
                                            title={isOpen ? "열림" : "닫힘"}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleToggle(index);
                                            }}
                                        >
                                            <span className="b-q-marker">Q</span>
                                            <span className="b-q-con">{post.title}</span>
                                        </a>
                                        <div
                                            className="b-faq-answer"
                                            ref={(el) => {
                                                answerRefs.current[index] = el;
                                            }}
                                            style={{
                                                maxHeight: isOpen ? `${openMaxHeight}px` : "0px",
                                            }}
                                        >
                                            <div className="b-faq-answer-inner">
                                                <div className="b-a-con">{post.content}</div>
                                            </div>

                                            <div className="b-btn-area">
                                                {canEdit && (
                                                    <Link
                                                        className="b-btn-modify"
                                                        href={`${basePath}/write?id=${post.id}`}
                                                    >
                                                        수정
                                                    </Link>
                                                )}
                                                {isAuthenticated && (
                                                    <button
                                                        type="button"
                                                        className="b-btn-delete"
                                                        disabled={isDeleting}
                                                        onClick={() => onDelete?.(post.id)}
                                                    >
                                                        삭제
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
}