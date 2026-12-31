"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    twttr?: { widgets?: { load?: () => void } };
  }
}

// Loads Twitter's widgets.js once and (re)renders any .twitter-tweet blockquotes
// on the page — including after client-side navigation.
export function TwitterEmbed() {
  const pathname = usePathname();

  useEffect(() => {
    const id = "twitter-widgets-js";
    // Match the site theme; must be set before the widget replaces the quote.
    const theme = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
    document
      .querySelectorAll<HTMLElement>("blockquote.twitter-tweet")
      .forEach((tweet) => (tweet.dataset.theme = theme));
    const render = () => window.twttr?.widgets?.load?.();

    if (document.getElementById(id)) {
      render();
      return;
    }
    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = "https://platform.twitter.com/widgets.js";
    script.onload = render;
    document.body.appendChild(script);
  }, [pathname]);

  return null;
}
