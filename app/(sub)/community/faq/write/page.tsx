"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BoardSavePayload, BoardType, BoardWriteFormData } from "@/app/types/board";
import BoardWrite from "@/app/components/community/BoardWrite";
import { useBoardDetail, useSaveBoard } from "@/app/hooks/useBoard";

function FaqWriteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const isEditMode = Boolean(editId);

  const basePath = "/community/faq";
  const boardType: BoardType = "FAQ";

  const { data: existingPost, isLoading } = useBoardDetail(
    editId ? editId : undefined,
    isEditMode,
  );
  const saveBoardMutation = useSaveBoard(editId);

  const handleSubmitForm = (formData: BoardWriteFormData) => {
    const payload: BoardSavePayload = {
      boardType,
      title: formData.title,
      content: formData.content,
      writer: formData.writer,
      topNoticeYn: false,
    };

    saveBoardMutation.mutate(payload, {
      onSuccess: () => {
        alert(isEditMode ? "FAQ가 수정되었습니다." : "FAQ가 등록되었습니다.");
        router.push(basePath);
      },
      onError: (err: Error) => {
        alert(err.message);
      },
    });
  };

  if (isEditMode && isLoading) {
    return <div>FAQ 정보를 불러오는 중...</div>;
  }

  const initialData: Partial<BoardWriteFormData> | undefined = existingPost
    ? {
        title: existingPost.title ? existingPost.title : "",
        writer: existingPost.writer ? existingPost.writer : "",
        content: existingPost.content ? existingPost.content : "",
      }
    : undefined;

  return (
    <BoardWrite
      fields={["title", "writer", "content"]}
      basePath={basePath}
      initialData={initialData}
      onSubmitForm={handleSubmitForm}
    />
  );
}

export default function FaqWritePage() {
  return (
    <Suspense fallback={<div>로딩 중...</div>}>
      <FaqWriteContent />
    </Suspense>
  );
}