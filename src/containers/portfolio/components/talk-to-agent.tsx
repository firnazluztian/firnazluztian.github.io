"use client";

import { useEffect, useState } from "react";

const FIRNAZ_AGENT = "https://firnazluztian.vercel.app";

const linkClassName =
  "inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400";

interface TalkToAgentLinkProps {
  label: string;
}

export const TalkToAgentLink = ({ label }: TalkToAgentLinkProps) => {
  return (
    <a href={FIRNAZ_AGENT} className={linkClassName}>
      {label}
    </a>
  );
};

export const TalkToAgentFloat = ({ label }: TalkToAgentLinkProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <a
      href={FIRNAZ_AGENT}
      className={`${linkClassName} fixed bottom-6 right-6 z-50 shadow-lg`}
    >
      {label}
    </a>
  );
};
