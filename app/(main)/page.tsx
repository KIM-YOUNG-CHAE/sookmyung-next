import MainVisual from "./_component/MainVisual";;
import MainQuickMenu from "./_component/MainQuickMenu";
import MainCalendar from "./_component/MainCalendar";
import MainNotice from "./_component/MainNotice";
import MainNews from "./_component/MainNews";
import MainGallery from "./_component/MainGallery";
import MainShortLink from "./_component/MainShortLink";
import "../styles/main.css";
import AuthHydration from "@/components/auth/AuthHydration";


export default async function page() {
  return (
    <main className="main-content">
      <AuthHydration />
      <MainVisual />
      <MainQuickMenu />
      <MainCalendar />
      <MainNotice />
      <MainNews />
      <MainGallery />
      <MainShortLink />
    </main>
  );
}
