const DEMO_COOKIE = "nz-demo";

export function enterDemoCookie() {
  document.cookie = `${DEMO_COOKIE}=1; path=/`;
}
export function exitDemoCookie() {
  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0`;
}
export function isDemoCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some(c => c.trim().startsWith(`${DEMO_COOKIE}=`));
}