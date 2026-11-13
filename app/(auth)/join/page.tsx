"use client"

import BoardButton from "@/app/components/community/(common)/BoardButton";
import Link from "next/link";

export default function page() {
    return (
        <div className="b-join-wrap">
            <h3 className="b-login-title">
                회원가입
            </h3>
            <div className="b-join-box">
                <form action="" method="">
                    <fieldset>
                        <legend className="hide">회원가입</legend>
                        <div className="b-join-con">
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-email">이메일</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input type="text" className="b-input" id="join-email" name="join-email-name" title="이메일" placeholder="이메일" />
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-pw">비밀번호</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input type="password" className="b-input" id="join-pw" name="join-pw-name" title="비밀번호" placeholder="비밀번호" />
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-pw-chk">비밀번호 확인</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input type="password" className="b-input" id="join-pw-chk" name="join-pw-chk-name" title="비밀번호 확인" placeholder="비밀번호 확인" />
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <label htmlFor="join-name">이름</label>
                                </div>
                                <div className="b-join-con-box">
                                    <input type="text" className="b-input" id="join-name" name="join-name-name" title="이름" placeholder="이름" />
                                </div>
                            </div>
                            <div className="b-join-info">
                                <div className="b-join-title-box">
                                    <p>전화번호</p>
                                </div>
                                <div className="b-join-con-box b-join-tel">
                                    <label className="hide" htmlFor="join-tel-first">전화번호 처음</label>
                                    <input type="text" className="b-input" id="join-tel-first" name="join-tel-first-name" title="전화번호" placeholder="010" />
                                    <span>~</span>
                                    <label className="hide" htmlFor="join-tel-middle">전화번호 중간</label>
                                    <input type="text" className="b-input" id="join-tel-middle" name="join-tel-middle-name" title="전화번호" placeholder="1234" />
                                    <span>~</span>
                                    <label className="hide" htmlFor="join-tel-last">전화번호 마지막</label>
                                    <input type="text" className="b-input" id="join-tel-last" name="join-tel-last-name" title="전화번호" placeholder="5678" />
                                </div>

                            </div>
                            <div className="b-join-btn-box">
                                <Link href={"./login"} title="바로가기">취소</Link>
                                <button>완료</button>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        </div>
    );
}