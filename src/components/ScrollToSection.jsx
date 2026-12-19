import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToSection() {
  const location = useLocation();

  useLayoutEffect(() => {
    const section = new URLSearchParams(location.search).get("section");
    const target = location.pathname === "/" && section && document.getElementById(section);
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
}
