import { useEffect } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);

  return (
    <div className="App">
      <Nav />
      <main data-testid="page-main" className="pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
