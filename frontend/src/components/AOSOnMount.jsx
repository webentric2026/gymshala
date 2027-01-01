import { useEffect } from "react";
import AOS from "aos";

/**
 * Re-register AOS scroll animations after lazily-loaded content mounts.
 * Wrap lazy routes/sections with this so their [data-aos] elements animate
 * (AOS only observes elements present at init / refreshHard time).
 */
export default function AOSOnMount({ children }) {
  useEffect(() => {
    AOS.refreshHard();
  }, []);
  return children;
}
