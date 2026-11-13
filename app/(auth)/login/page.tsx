"use client"

import Link from "next/link";

export default function page() {
    return (
        <div className="b-login-wrap">
            <h3 className="b-login-title">
                로그인
            </h3>
            <div className="b-login-box">
                <form action="" method="">
                    <fieldset>
                        <legend className="hide">로그인</legend>
                        <div className="b-login-con">
                            <div className="b-login-info b-login-email">
                                <label className="hide" htmlFor="member-email">이메일</label>
                                <input type="text" className="b-input" id="member-email" name="member-email-name" title="이메일" placeholder="이메일" />
                            </div>
                            <div className="b-login-info b-login-pw">
                                <label className="hide" htmlFor="member_pw">비밀번호</label>
                                <input type="password" className="b-input" id="member_pw" name="member_pw" title="비밀번호" placeholder="비밀번호" />
                            </div>
                            <div className="b-login-btn-box">
                                <button className="b-login-btn" title="로그인">로그인</button>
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
                                        <Link href="#none" className="social-kakao">카카오</Link>
                                    </li>
                                    <li>
                                        <Link href="#none" className="social-naver">네이버</Link>
                                    </li>
                                    <li>
                                        <Link href="#none" className="social-google">구글</Link>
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