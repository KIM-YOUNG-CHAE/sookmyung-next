export function isTopNoticeActive(
  topNoticeYn: boolean,
  noticeEndDt?: string | null
): boolean {
  if (!topNoticeYn) return false;
  if (!noticeEndDt) return true;

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const todayStr = `${yyyy}-${mm}-${dd}`;

  return todayStr <= noticeEndDt;
}