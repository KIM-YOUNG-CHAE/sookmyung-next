import SubVisual from "../components/sub/SubVisual";
import "../styles/board/board.css";

export default async function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="sub-container">
            <div className="sub-visual-wrap">
                <SubVisual />
            </div>
            <main className="content-wrap">
                {children}
            </main>
        </div>
    );
}