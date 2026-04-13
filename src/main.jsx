import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Website from "../Website.jsx";
import CaseStudy from "../CaseStudy.jsx";

function App() {
  const [page, setPage] = useState(() =>
    window.location.pathname === "/case-studies" ? "case-studies" : "home"
  );

  useEffect(() => {
    window.__navigateTo = (p) => {
      setPage(p);
      window.history.pushState({}, "", p === "home" ? "/" : `/${p}`);
      window.scrollTo(0, 0);
    };
    const onPop = () => {
      setPage(window.location.pathname === "/case-studies" ? "case-studies" : "home");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return page === "case-studies" ? <CaseStudy onBack={() => window.__navigateTo("home")} /> : <Website />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
