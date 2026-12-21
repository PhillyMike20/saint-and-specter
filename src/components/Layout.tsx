import { Outlet } from "react-router-dom";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ScrollToTop } from "./ScrollToTop";

export function Layout() {
  return (
    <div className="grain flex min-h-screen flex-col bg-obsidian text-ivory">
      <ScrollToTop />
      <SiteHeader />
      <div id="main-content" className="flex-1">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  );
}
