"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BoardSavePayload, BoardType, BoardWriteFormData } from "@/app/types/board";
import BoardWrite from "@/app/components/community/BoardWrite";
import { useBoardDetail, useSaveBoard } from "@/app/hooks/useBoard";

function NoticeWriteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const isEditMode = Boolean(editId);

  const basePath = "/community/notice";
  const boardType: BoardType = "NOTICE";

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
      topNoticeYn: formData.topNoticeYn,
      noticeStartDt: formData.noticeStartDt ? formData.noticeStartDt : undefined,
      noticeEndDt: formData.noticeEndDt ? formData.noticeEndDt : undefined,
      category: formData.type !== "전체" ? formData.type : undefined,
    };

    saveBoardMutation.mutate(payload, {
      onSuccess: () => {
        alert(isEditMode ? "게시글이 수정되었습니다." : "게시글이 등록되었습니다.");
        router.push(isEditMode ? `${basePath}/${editId}` : basePath);
      },
      onError: (err: Error) => {
        alert(err.message);
      },
    });
  };

  if (isEditMode && isLoading) {
    return <div>게시글 정보를 불러오는 중...</div>;
  }

  const initialData: Partial<BoardWriteFormData> | undefined = existingPost
    ? {
        topNoticeYn: Boolean(existingPost.topNoticeYn),
        noticeStartDt: existingPost.noticeStartDt
          ? existingPost.noticeStartDt.slice(0, 10)
          : "",
        noticeEndDt: existingPost.noticeEndDt
          ? existingPost.noticeEndDt.slice(0, 10)
          : "",
        title: existingPost.title ? existingPost.title : "",
        writer: existingPost.writer ? existingPost.writer : "",
        type: existingPost.category ? existingPost.category : "전체",
        content: existingPost.content ? existingPost.content : "",
      }
    : undefined;

  return (
    <BoardWrite
      fields={["notice", "title", "writer", "content"]}
      basePath={basePath}
      initialData={initialData}
      onSubmitForm={handleSubmitForm}
    />
  );
}

export default function NoticeWritePage() {
  return (
    <Suspense fallback={<div>게시글 정보를 불러오는 중...</div>}>
      <NoticeWriteContent />
    </Suspense>
  );
}