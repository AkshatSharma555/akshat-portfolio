import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react";

interface Visit {
  path: string;
  hash: string;
  restore?: { top: number; left: number; focus?: string };
}

function currentPage(): Visit {
  return { path: location.pathname.replace(/\/+$/, "") || "/", hash: location.hash };
}

// Keep native hash links, downloads, new tabs and modified clicks intact.
export function usePage() {
  const [page, setPage] = useState(currentPage);
  useEffect(() => {
    function restore(event: PopStateEvent) {
      const next = currentPage();
      setPage(previous => previous.path === next.path ? previous : { ...next, restore: event.state?.portfolio });
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin ||
      link.pathname === location.pathname) return;
    event.preventDefault();
    const portfolio = {
      top: window.scrollY,
      left: document.getElementById("project-track")?.scrollLeft ?? 0,
      focus: link.id || undefined,
    };
    history.replaceState({ ...history.state, portfolio }, "");
    history.pushState(null, "", link.href);
    setPage(currentPage());
  }
  return { page, navigate };
}

// Mount inside Suspense so restoration runs after the destination has a layout.
export function PagePosition({ page }: { page: Visit }) {
  useLayoutEffect(() => {
    const { hash, restore } = page;
    if (restore) {
      const row = document.getElementById("project-track");
      if (row) row.scrollLeft = restore.left;
      if (restore.focus) document.getElementById(restore.focus)?.focus({ preventScroll: true });
      window.scrollTo?.({ top: restore.top, behavior: "instant" });
    } else if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({ behavior: "instant" });
    } else if (page.path !== "/" || window.scrollY) {
      document.getElementById("main")?.focus({ preventScroll: true });
      window.scrollTo?.({ top: 0, behavior: "instant" });
    }
  }, [page]);
  return null;
}
