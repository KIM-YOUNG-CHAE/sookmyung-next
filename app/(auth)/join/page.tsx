"use client"

import BoardButton from "@/app/components/community/(common)/BoardButton";
import { ApiErrorResponse, ApiResponse } from "@/app/types/api-common";
import { JoinFormData, MemberRegisterDTO } from "@/app/types/member";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function page() {
    const router = useRouter()

    const {
        register, handleSubmit, getValues, formState: { isSubmitting, errors }
    } = useForm<JoinFormData>({ mode: "onChange" })
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-z\d!@#$%^&*]{8,}$/;

    const join = async (memberRegisterDTO: MemberRegisterDTO) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/members/join`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(memberRegisterDTO),
        })
        if (!res.ok) {
            const result: ApiErrorResponse = await res.json()
            throw new Error(result.message)
        }
        return res.json()
    }
    const joinMutation = useMutation({
        mutationFn: join,
        onSuccess: (res: ApiResponse) => {
            if (res.success) {
                // zustand로 처리
                alert(res.message)
                router.push("/login")
            }
        },
        onError: (err) => {
            alert(err)
        }
    })

    const onSubmit = (formData: JoinFormData) => {
        const {
            memberPasswordConfirm,
            telFirst,
            telMiddle,
            telLast,
            ...rest
        } = formData;

        const payload: MemberRegisterDTO = {
            ...rest,
            memberPhone: `${telFirst}${telMiddle}${telLast}`,
        };

        joinMutation.mutate(payload);
    };

    return (
        <div className="b-join-wrap">
            <h3 className="b-login-title">
                회원가입
            </h3>
            <div className="b-join-box">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset>
                        <legend className="hide">회원가입</legend>
                        <div className="b-join-con">
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-email">이메일</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input
                                        type="text"
                                        className="b-input"
                                        id="join-email"
                                        title="이메일"
                                        placeholder="이메일을 입력하세요"
                                        {...register("memberEmail", {
                                            required: true,
                                            pattern: emailRegex
                                        })}
                                    />
                                    {errors?.memberEmail?.type === "required" && (
                                        <span className="s-txt">이메일을 입력해주세요</span>
                                    )}
                                    {errors?.memberEmail?.type === "pattern" && (
                                        <span className="s-txt">이메일 양식에 맞게 입력해주세요</span>
                                    )}
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-pw">비밀번호</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input
                                        type="password"
                                        className="b-input"
                                        id="join-pw"
                                        placeholder="비밀번호를 입력하세요"
                                        {...register("memberPassword", {
                                            required: true,
                                            pattern: passwordRegex
                                        })}
                                    />
                                    {errors?.memberPassword?.type === "required" && (
                                        <span className="s-txt">비밀번호를 입력해주세요</span>
                                    )}
                                    {errors?.memberPassword?.type === "pattern" && (
                                        <span className="s-txt">소문자, 숫자, 특수문자를 각 하나 포함한 8자리 이상이여야 합니다</span>
                                    )}
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-pw-chk">비밀번호 확인</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input
                                        type="password"
                                        className="b-input"
                                        id="join-pw-chk"
                                        placeholder="비밀번호를 확인해주세요"
                                        {...register("memberPasswordConfirm", {
                                            required: true,
                                            validate: {
                                                matchPassword: (memberPasswordConfirm) => {
                                                    const { memberPassword } = getValues()
                                                    console.log(memberPassword, memberPasswordConfirm, memberPassword === memberPasswordConfirm)
                                                    return memberPassword === memberPasswordConfirm
                                                }
                                            }
                                        })}
                                    />
                                    {errors?.memberPasswordConfirm && (
                                        <span className="s-txt">비밀번호를 확인해주세요</span>
                                    )}

                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-name">이름</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input
                                        type="text"
                                        className="b-input"
                                        id="join-name"
                                        placeholder="이름을 입력하세요"
                                        {...register("memberName", {
                                            required: true,
                                        })}
                                    />
                                    {errors?.memberName && (
                                        <span className="s-txt">이름을 입력해주세요</span>
                                    )}
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-age">나이</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input
                                        type="text"
                                        className="b-input"
                                        id="join-age"
                                        maxLength={3}
                                        placeholder="나이를 입력하세요"
                                        {...register("memberAge", {
                                            required: "나이를 입력해주세요",
                                            valueAsNumber: true,
                                            min: {
                                                value: 1,
                                                message: "1 이상의 숫자를 입력해주세요",
                                            },
                                            validate: (value) =>
                                                !Number.isNaN(value) || "숫자만 입력해주세요",
                                        })}
                                    />
                                    {errors?.memberAge && (
                                        <span className="s-txt">
                                            {typeof errors.memberAge.message === "string"
                                                ? errors.memberAge.message
                                                : "나이를 올바르게 입력해주세요"}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <p>전화번호</p>
                                </div>
                                <div className="b-join-con-box b-join-tel">
                                    <div>
                                        <label className="hide" htmlFor="join-tel-first">전화번호 처음</label>
                                        <input
                                            type="text"
                                            maxLength={3}
                                            className="b-input"
                                            id="join-tel-first"
                                            placeholder="010"
                                            {...register("telFirst", {
                                                required: true,
                                                pattern: /^\d{3}$/,
                                            })}
                                        />
                                        <span>~</span>
                                        <label className="hide" htmlFor="join-tel-middle">전화번호 중간</label>
                                        <input
                                            type="text"
                                            maxLength={4}
                                            className="b-input"
                                            id="join-tel-middle"
                                            placeholder="1234"
                                            {...register("telMiddle", {
                                                required: true,
                                                pattern: /^\d{3,4}$/,
                                            })}
                                        />
                                        <span>~</span>
                                        <label className="hide" htmlFor="join-tel-last">전화번호 마지막</label>
                                        <input
                                            type="text"
                                            maxLength={4}
                                            className="b-input"
                                            id="join-tel-last"
                                            placeholder="5678"
                                            {...register("telLast", {
                                                required: true,
                                                pattern: /^\d{4}$/,
                                            })}
                                        />
                                    </div>
                                    {(errors?.telFirst || errors?.telMiddle || errors?.telLast) && (
                                        <span className="s-txt">전화번호를 올바르게 입력해주세요</span>
                                    )}
                                </div>
                            </div>
                            <div className="b-join-btn-box">
                                <Link href={"./login"} title="바로가기">취소</Link>
                                <button disabled={isSubmitting}>완료</button>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        </div>
    );
}