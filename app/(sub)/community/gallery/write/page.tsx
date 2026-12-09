"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BoardWrite from "@/app/components/community/BoardWrite";
import { useBoardDetail, useSaveBoard } from "@/app/hooks/useBoard";
import { BoardWriteFormData } from "@/app/types/board";

function GalleryWriteContent() {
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
        const payload = {
            boardType: "GALLERY" as const,
            title: formData.title,
            writer: formData.writer,
            content: formData.content,
            thumbUrl: formData.thumb || "",
            topNoticeYn: false,
        };

        saveMutation.mutate(payload, {
            onSuccess: (saved) => {
                alert(isEdit ? "게시글이 수정되었습니다." : "게시글이 등록되었습니다.");

                if (isEdit && idParam) {
                    router.push(`/community/gallery/${idParam}`);
                } else if (saved?.id) {
                    router.push(`/community/gallery/${saved.id}`);
                } else {
                    router.push("/community/gallery");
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
            fields={["title", "writer", "content", "thumb"]}
            basePath="/community/gallery"
            uploadFolder="gallery"
            initialData={
                isEdit && post
                    ? {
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

export default function GalleryWritePage() {
    return (
        <Suspense fallback={<div>불러오는 중...</div>}>
            <GalleryWriteContent />
        </Suspense>
    );
}