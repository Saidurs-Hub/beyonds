import { useEffect } from "react";

// Metadata belongs to the mounted route and is restored on navigation.
export default function useNavaMetadata(title: string, noindex = false) {
  useEffect(() => {
    const originalTitle = document.title;
    const existing = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const originalRobots = existing?.content;
    const robots = noindex ? existing ?? document.createElement("meta") : undefined;
    if (robots) {
      robots.name = "robots";
      robots.content = "noindex";
      if (!existing) document.head.appendChild(robots);
    }
    document.title = title;
    const observer = new MutationObserver(() => { if (document.title !== title) document.title = title; });
    const titleNode = document.querySelector("title");
    if (titleNode) observer.observe(titleNode, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      document.title = originalTitle;
      if (robots && existing && originalRobots !== undefined) existing.content = originalRobots;
      else robots?.remove();
    };
  }, [title, noindex]);
}
