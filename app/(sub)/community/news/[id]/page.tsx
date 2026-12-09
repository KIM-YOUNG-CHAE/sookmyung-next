"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import BoardDetail from "@/app/components/community/BoardDetail";
import { useBoardDetail, useDeleteBoard } from "@/app/hooks/useBoard";

interface NewsDetailProps {
    params: Promise<{
        id: string;
    }>;
}

export default function NewsDetailPage({ params }: NewsDetailProps) {
    const { id } = use(params);
    const router = useRouter();
    const basePath = "/community/news";

    const [isDeletingRedirect, setIsDeletingRedirect] = useState(false);
    const deleteMutation = useDeleteBoard();

    const { data: post, isLoading, isError } = useBoardDetail(
        id,
        !isDeletingRedirect && !deleteMutation.isPending
    );

    const handleDelete = () => {
        if (!id || deleteMutation.isPending || isDeletingRedirect) return;
        if (!window.confirm("게시글을 삭제하시겠습니까?")) return;

        deleteMutation.mutate(id, {
            onSuccess: () => {
                setIsDeletingRedirect(true);
                alert("게시글이 삭제되었습니다.");
                router.push(basePath);
            },
            onError: (error: Error) => {
                alert(error.message);
            },
        });
    };

    if (isDeletingRedirect) return <div>목록으로 이동 중...</div>;
    if (isLoading) return <div>불러오는 중...</div>;
    if (isError) return <div>게시글을 불러오지 못했습니다.</div>;
    if (!post) return <div>게시글이 없습니다.</div>;

    return (
        <BoardDetail
            id={id}
            basePath={basePath}
            post={post}
            onDelete={handleDelete}
        />
    );
}