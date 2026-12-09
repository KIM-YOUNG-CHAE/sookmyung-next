"use client";

import useAuthStore from "@/app/stores/useAuthStore";
import { BoardButtonProps } from "@/app/types/board";
import Link from "next/link";

export default function BoardButton({
    mode,
    align = "right",
    basePath = "/community/notice",
    id,
    canEdit = false,
    onDelete,
}: BoardButtonProps) {
    const { isAuthenticated } = useAuthStore();

    return (
        <div className={`b-btn-wrap ${align}`}>
            {/* 목록 화면일 때 */}
            {mode === "list" && isAuthenticated && (
                <Link href={`${basePath}/write`} className="b-btn blue">글쓰기</Link>
            )}

            {/* 상세 화면일 때 */}
            {mode === "detail" && (
                <>
                    <Link href={basePath} className="b-btn blue">목록</Link>
                    {isAuthenticated && canEdit && (
                        <>
                            <Link href={`${basePath}/write?id=${id}`} className="b-btn">수정</Link>
                            <button type="button" className="b-btn" onClick={onDelete}>삭제</button>
                        </>
                    )}
                </>
            )}

            {/* 작성 화면일 때 */}
            {mode === "write" && (
                <>
                    <Link href={basePath} className="b-btn">취소</Link>
                    <button type="submit" className="b-btn blue">등록</button>
                </>
            )}
        </div>
    );
}