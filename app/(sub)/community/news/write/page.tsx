"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BoardWrite from "@/app/components/community/BoardWrite";
import { useBoardDetail, useSaveBoard } from "@/app/hooks/useBoard";
import { BoardWriteFormData } from "@/app/types/board";

function NewsWriteContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const idParam = searchParams.get("id");
    const isEdit = Boolean(idParam);

    const { data: post, isLoading: isDetailLoading } = useBoardDetail(
        idParam ? idParam : undefined,
        isEdit
    );
    const saveMutation = useSaveBoard(idParam);

    const handleSubmitForm = (formData: BoardWriteFormData) => {
        if (saveMutation.isPending) return;

        const payload = {
            boardType: "NEWS" as const,
            category: formData.type === "전체" ? "" : formData.type,
            title: formData.title,
            writer: formData.writer,
            content: formData.content,
            thumbUrl: formData.thumb ? formData.thumb : "",
            topNoticeYn: false,
        };

        saveMutation.mutate(payload, {
            onSuccess: (saved) => {
                alert(isEdit ? "게시글이 수정되었습니다." : "게시글이 등록되었습니다.");

                if (isEdit && idParam) {
                    router.push(`/community/news/${idParam}`);
                } else if (saved?.id) {
                    router.push(`/community/news/${saved.id}`);
                } else {
                    router.push("/community/news");
                }
            },
            onError: (error: Error) => {
                alert(error.message);
            },
        });
    };

    if (isEdit && isDetailLoading) return <div>불러오는 중...</div>;

    return (
        <BoardWrite
            fields={["type", "title", "writer", "content", "thumb"]}
            basePath="/community/news"
            uploadFolder="news"
            initialData={
                isEdit && post
                    ? {
                        type: post.category ? post.category : "전체",
                        title: post.title,
                        writer: post.writer,
                        content: post.content,
                        thumb: post.thumbUrl ? post.thumbUrl : "",
                    }
                    : undefined
            }
            onSubmitForm={handleSubmitForm}
        />
    );
}

export default function NewsWritePage() {
    return (
        <Suspense fallback={<div>불러오는 중...</div>}>
            <NewsWriteContent />
        </Suspense>
    );
}