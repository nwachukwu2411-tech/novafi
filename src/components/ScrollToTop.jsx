import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // When the path changes (e.g. from "/" to "/careers"), scroll to (0, 0)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component doesn't render anything, it just does logic
}
