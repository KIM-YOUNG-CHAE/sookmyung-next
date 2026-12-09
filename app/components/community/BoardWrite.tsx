"use client";

import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Controller, FieldErrors, useForm } from "react-hook-form";
import BoardButton from "./(common)/BoardButton";
import useAuthStore from "@/app/stores/useAuthStore";
import {
    BoardWriteFieldProps,
    BoardWriteFormData,
    BoardWriteProps,
} from "@/app/types/board";

const formatDateToYmd = (date: Date | null): string => {
    if (!date) return "";
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};

const parseYmdToDate = (value?: string): Date | null => {
    if (!value) return null;
    const [y, m, d] = value.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
};

const extractFileName = (url?: string): string => {
    if (!url) return "";
    const withoutQuery = url.split("?")[0];
    const rawName = withoutQuery.split("/").pop() || "";
    const decoded = decodeURIComponent(rawName);
    const match = decoded.match(/^(?:t_)?[0-9a-fA-F-]{36}_(.+)$/);
    return match ? match[1] : decoded;
};

export const NoticeField = ({ register, control, watch, setValue }: BoardWriteFieldProps) => {
    const topNoticeYn = watch ? Boolean(watch("topNoticeYn")) : false;
    const startDt = watch ? watch("noticeStartDt") : "";
    const endDt = watch ? watch("noticeEndDt") : "";

    const todayStr = formatDateToYmd(new Date());
    const isExpired = Boolean(endDt && todayStr > endDt);

    useEffect(() => {
        if (!setValue) return;

        // 1. 상단 공지 체크를 껐을 때: 날짜 값 초기화
        if (!topNoticeYn) {
            if (startDt) setValue("noticeStartDt", "");
            if (endDt) setValue("noticeEndDt", "");
            return;
        }

        // 2. 상단 공지가 켜진 상태에서 종료일이 지나면 자동으로 끄고 날짜 비우기
        if (isExpired) {
            setValue("topNoticeYn", false);
            setValue("noticeStartDt", "");
            setValue("noticeEndDt", "");
        }
    }, [topNoticeYn, startDt, endDt, isExpired, setValue]);

    const isDateDisabled = !topNoticeYn;

    return (
        <div className="b-table-box">
            <div className="b-row-box">
                <div className="b-title-box">
                    <label htmlFor="wr-notice-start-dt">공지여부</label>
                </div>
                <div className="b-con-box">
                    <div className="b-con b-period-con">
                        <div className="b-chk-box">
                            <input
                                type="checkbox"
                                id="topNoticeYn"
                                className="b-chk"
                                {...register("topNoticeYn")}
                            />
                            <label htmlFor="topNoticeYn">상단 공지</label>
                        </div>
                        <div>
                            {control ? (
                                <Controller
                                    control={control}
                                    name="noticeStartDt"
                                    render={({ field }) => (
                                        <DatePicker
                                            id="wr-notice-start-dt"
                                            selected={parseYmdToDate(field.value)}
                                            disabled={isDateDisabled}
                                            onChange={(date: Date | null) =>
                                                field.onChange(formatDateToYmd(date))
                                            }
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="0000-00-00"
                                            className="b-input datepicker"
                                        />
                                    )}
                                />
                            ) : (
                                <input
                                    type="text"
                                    id="wr-notice-start-dt"
                                    className="b-input datepicker"
                                    placeholder="0000-00-00"
                                    disabled={isDateDisabled}
                                    {...register("noticeStartDt")}
                                />
                            )}
                        </div>
                        <span>~</span>
                        <div>
                            <label className="hide" htmlFor="wr-notice-end-dt">공지종료일</label>
                            {control ? (
                                <Controller
                                    control={control}
                                    name="noticeEndDt"
                                    render={({ field }) => (
                                        <DatePicker
                                            id="wr-notice-end-dt"
                                            selected={parseYmdToDate(field.value)}
                                            minDate={parseYmdToDate(startDt) ?? undefined}
                                            disabled={isDateDisabled}
                                            onChange={(date: Date | null) =>
                                                field.onChange(formatDateToYmd(date))
                                            }
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="0000-00-00"
                                            className="b-input datepicker"
                                        />
                                    )}
                                />
                            ) : (
                                <input
                                    type="text"
                                    id="wr-notice-end-dt"
                                    className="b-input datepicker"
                                    placeholder="0000-00-00"
                                    disabled={isDateDisabled}
                                    {...register("noticeEndDt")}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const TitleField = ({ register }: BoardWriteFieldProps) => (
    <div className="b-table-box">
        <div className="b-row-box">
            <div className="b-title-box">
                <label htmlFor="wr-title">제목</label>
                <span className="b-wr-required">*</span>
            </div>
            <div className="b-con-box">
                <div className="b-con">
                    <input
                        type="text"
                        className="b-input"
                        id="wr-title"
                        placeholder="제목을 입력해주세요"
                        {...register("title", { required: true })}
                    />
                </div>
            </div>
        </div>
    </div>
);

export const WriterField = ({ register }: BoardWriteFieldProps) => (
    <div className="b-table-box">
        <div className="b-row-box">
            <div className="b-title-box">
                <label htmlFor="wr-name">작성자<span className="b-wr-required">*</span></label>
            </div>
            <div className="b-con-box">
                <div className="b-con">
                    <input
                        type="text"
                        className="b-input"
                        id="wr-name"
                        readOnly
                        placeholder="작성자명을 입력해주세요"
                        {...register("writer", { required: true })}
                    />
                </div>
            </div>
        </div>
    </div>
);

export const TypeField = ({ register }: BoardWriteFieldProps) => (
    <div className="b-table-box">
        <div className="b-row-box">
            <div className="b-title-box">
                <label htmlFor="wr-type">유형</label>
            </div>
            <div className="b-con-box">
                <div className="b-con">
                    <select
                        className="b-select"
                        id="wr-type"
                        {...register("type")}
                    >
                        <option value="전체">전체</option>
                        <option value="NEWS">NEWS</option>
                        <option value="PEOPLE">PEOPLE</option>
                        <option value="RESEARCH">RESEARCH</option>
                    </select>
                </div>
            </div>
        </div>
    </div>
);

export const ContentField = ({ register }: BoardWriteFieldProps) => (
    <div className="b-table-box">
        <div className="b-row-box">
            <div className="b-title-box">
                <label htmlFor="wr-con">내용<span className="b-wr-required">*</span></label>
            </div>
            <div className="b-con-box">
                <div className="b-con">
                    <textarea
                        className="b-input b-textarea"
                        id="wr-con"
                        {...register("content", { required: true })}
                    />
                </div>
            </div>
        </div>
    </div>
);

export const ThumbField = ({
    register,
    setValue,
    watch,
    uploadFolder = "gallery",
}: BoardWriteFieldProps & { uploadFolder?: string }) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");
    const currentThumb = watch ? watch("thumb") : "";
    const displayFileName = extractFileName(currentThumb);

    const handleRemoveThumb = async () => {
        const targetUrl = currentThumb;
        setUploadError("");

        if (targetUrl && targetUrl.includes("amazonaws.com")) {
            try {
                const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:10000";
                const res = await fetch(`${backendUrl}/boards/upload`, {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ url: targetUrl }),
                });

                const json = await res.json();
                if (!res.ok || !json?.success) {
                    throw new Error(json && json.message ? json.message : "이미지 삭제에 실패했습니다.");
                }
            } catch (err) {
                setUploadError(err instanceof Error ? err.message : "삭제 중 오류가 발생했습니다.");
                return;
            }
        }

        setValue?.("thumb", "", { shouldValidate: true });
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadError("");
        setIsUploading(true);

        try {
            const formData = new FormData();
            formData.append("file", file);

            const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:10000";
            const folderParam = encodeURIComponent(uploadFolder);
            const res = await fetch(`${backendUrl}/boards/upload?folder=${folderParam}`, {
                method: "POST",
                body: formData,
                credentials: "include",
            });

            const json = await res.json();
            if (!res.ok || !json?.success) {
                throw new Error(json?.message ? json.message : "이미지 업로드에 실패했습니다.");
            }

            const dataObj = json.data ? json.data : {};
            const nextThumb = dataObj.thumbnailUrl ? dataObj.thumbnailUrl : dataObj.originalUrl ? dataObj.originalUrl : "";
            setValue?.("thumb", nextThumb, { shouldValidate: true });
        } catch (err) {
            setUploadError(err instanceof Error ? err.message : "업로드 중 오류가 발생했습니다.");
        } finally {
            setIsUploading(false);
            e.target.value = "";
        }
    };

    return (
        <div className="b-table-box">
            <div className="b-row-box">
                <div className="b-title-box">
                    <label htmlFor="wr-thumb">썸네일</label>
                </div>
                <div className="b-con-box">
                    <div className="b-con">
                        <input
                            type="text"
                            className="b-input"
                            id="wr-thumb"
                            readOnly
                            placeholder="썸네일을 업로드해주세요"
                            {...register("thumb")}
                        />
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                        />
                        <button
                            className="b-file-btn"
                            title="파일첨부"
                            type="button"
                            disabled={isUploading}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <span>{isUploading ? "업로드 중..." : "파일선택"}</span>
                        </button>
                        {currentThumb ? (
                            <button
                                className="b-file-btn"
                                title="썸네일 삭제"
                                type="button"
                                disabled={isUploading}
                                onClick={handleRemoveThumb}
                            >
                                <span>삭제</span>
                            </button>
                        ) : null}
                    </div>
                    {displayFileName ? <p className="s-txt">{displayFileName}</p> : null}
                    {uploadError ? <span className="s-txt">{uploadError}</span> : null}
                </div>
            </div>
        </div>
    );
};

export default function BoardWrite({
    fields,
    basePath,
    initialData,
    onSubmitForm,
    uploadFolder = "gallery",
}: BoardWriteProps & { uploadFolder?: string }) {
    const member = useAuthStore((state) => state.member);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        control,
        watch,
        formState: { errors },
    } = useForm<BoardWriteFormData>({
        mode: "onChange",
        defaultValues: {
            topNoticeYn: false,
            noticeStartDt: "",
            noticeEndDt: "",
            title: "",
            writer: "",
            type: "전체",
            content: "",
            thumb: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            reset({
                topNoticeYn: initialData.topNoticeYn ?? false,
                noticeStartDt: initialData.noticeStartDt ?? "",
                noticeEndDt: initialData.noticeEndDt ?? "",
                title: initialData.title ?? "",
                writer: initialData.writer ?? member?.memberName ?? "",
                type: initialData.type ?? "전체",
                content: initialData.content ?? "",
                thumb: initialData.thumb ?? "",
            });
        }
    }, [initialData, reset, member?.memberName]);

    useEffect(() => {
        if (!initialData && member?.memberName) {
            setValue("writer", member.memberName);
        }
    }, [initialData, member, setValue]);

    const fieldComponentMap: { [key: string]: React.ReactNode } = {
        notice: (
            <NoticeField
                key="notice"
                register={register}
                errors={errors}
                control={control}
                watch={watch}
                setValue={setValue}
            />
        ),
        title: <TitleField key="title" register={register} errors={errors} />,
        writer: <WriterField key="writer" register={register} errors={errors} />,
        type: <TypeField key="type" register={register} errors={errors} />,
        content: <ContentField key="content" register={register} errors={errors} />,
        thumb: (
            <ThumbField
                key="thumb"
                register={register}
                errors={errors}
                setValue={setValue}
                watch={watch}
                uploadFolder={uploadFolder}
            />
        ),
    };

    const onSubmit = (data: BoardWriteFormData) => {
        if (onSubmitForm) {
            onSubmitForm(data);
        } else {
            console.log("작성 데이터:", data);
        }
    };

    const onInvalid = (formErrors: FieldErrors<BoardWriteFormData>) => {
        if (fields.includes("title") && formErrors.title) {
            alert("제목을 입력해주세요.");
            return;
        }
        if (fields.includes("writer") && formErrors.writer) {
            alert("작성자명을 입력해주세요.");
            return;
        }
        if (fields.includes("content") && formErrors.content) {
            alert("내용을 입력해주세요.");
        }
    };

    return (
        <div className="bn-write-common">
            <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
                <fieldset>
                    <legend className="hide">게시판 작성</legend>
                    <div className="b-table-outer">
                        <div className="b-table-wrap">
                            {fields.map((fieldName) => fieldComponentMap[fieldName])}
                        </div>
                    </div>
                </fieldset>
                <BoardButton align="center" basePath={basePath} mode="write" />
            </form>
        </div>
    );
}