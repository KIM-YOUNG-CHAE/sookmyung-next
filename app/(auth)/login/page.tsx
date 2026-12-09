"use client"

import Link from "next/link";
import { ApiErrorResponse, ApiResponse } from "@/app/types/api-common";
import { JoinFormData, MemberLoginDTO } from "@/app/types/member";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import useAuthStore from "@/app/stores/useAuthStore";

export default function page() {

    const router = useRouter()
    const { setIsAuthenticated, setMember } = useAuthStore()


    const {
        register, handleSubmit, getValues, formState: { isSubmitting, errors }
    } = useForm<JoinFormData>({ mode: "onChange" })
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-z\d!@#$%^&*]{8,}$/;

    const login = async (memberLoginDTO: MemberLoginDTO) => {
        const res = await fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/login`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(memberLoginDTO),
        })
        if (!res.ok) {
            const result: ApiErrorResponse = await res.json()
            throw new Error(result.message)
        }
        return res.json()
    }
    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: async (res: ApiResponse) => {
            if (res.success) {
                try {
                    const meRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`, {
                        method: "GET",
                        credentials: "include",
                    });

                    if (meRes.ok) {
                        const meResult: ApiResponse = await meRes.json();
                        setMember(meResult.data);
                    }
                } catch (error) {
                    console.log("회원 정보 조회 실패:", error);
                }

                setIsAuthenticated(true);
                router.push("/");
            }
        },
        onError: (err) => {
            console.log("실패시 err", err);
            setIsAuthenticated(false);
            setMember(null);
            alert("이메일 혹은 비밀번호가 다릅니다");
        },
    })

    const onSubmit = (member: MemberLoginDTO) => {
        loginMutation.mutate(member);
    };

    return (
        <div className="b-login-wrap">
            <h3 className="b-login-title">
                로그인
            </h3>
            <div className="b-login-box">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset>
                        <legend className="hide">로그인</legend>
                        <div className="b-login-con">
                            <div className="b-login-info b-login-email">
                                <label className="hide" htmlFor="login-email">이메일</label>
                                <input
                                    type="text"
                                    className="b-input"
                                    id="login-email"
                                    placeholder="이메일"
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
                            <div className="b-login-info b-login-pw">
                                <label className="hide" htmlFor="login-pw">비밀번호</label>
                                <input
                                    type="password"
                                    className="b-input"
                                    id="login-pw"
                                    placeholder="비밀번호"
                                    autoComplete="current-password"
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
                            <div className="b-login-btn-box">
                                <button disabled={isSubmitting} className="b-login-btn" title="로그인">로그인</button>
                            </div>
                            <div className="b-join-box">
                                <Link href={"../join"} title="바로가기" className="b-join-link">회원가입</Link>
                            </div>
                            <div className="b-login-social-box">
                                <p>
                                    간편로그인
                                </p>
                                <ul>
                                    <li>
                                        <Link href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/google`} className="social-google">구글</Link>
                                    </li>
                                    <li>
                                        <Link href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/kakao`} className="social-kakao">카카오</Link>
                                    </li>
                                    <li>
                                        <Link href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/naver`} className="social-naver">네이버</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        </div>
    );
}