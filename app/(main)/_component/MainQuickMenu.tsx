import Image from "next/image"

export default function MainQuickMenu() {
    return (
        <div className="main-content-wrap main-content-wrap01">
            <div className="main-content-box01">
                <div className="main-mini-wrap">
                    <div className="main-quick-box">
                        <h3 className="quick-title">
                            QUICK MENU
                        </h3>
                        <ul>
                            <li>
                                <a href="https://smsso.sookmyung.ac.kr/sso/auth?&client_id=EP&response_type=code&state=1753858650468&p_sid=null&rd_c_p=loginparam" title="새창열기" target="_blank">
                                    <img src="/assets/images/main/ico-main-quick02@2x.png" alt="" />
                                    <span>숙명포털</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://snowboard.sookmyung.ac.kr/login/index.php" title="새창열기" target="_blank">
                                    <img src="/assets/images/main/ico-main-quick03@2x.png" alt="" />
                                    <span>SnowBoard<br />(학습관리)</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://snoway.sookmyung.ac.kr/login.jsp" title="새창열기" target="_blank">
                                    <img src="/assets/images/main/ico-main-quick04@2x.png" alt="" />
                                    <span>SNOWAY<br />(경력개발)</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://lib.sookmyung.ac.kr/" title="새창열기" target="_blank">
                                    <img src="/assets/images/main/ico-main-quick05@2x.png" alt="" />
                                    <span>중앙도서관</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.sookmyung.ac.kr/kr/intro/school-number.do" title="새창열기" target="_blank">
                                    <img src="/assets/images/main/ico-main-quick06@2x.png" alt="" />
                                    <span>전화번호 검색</span>
                                </a>
                            </li>
                            
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}