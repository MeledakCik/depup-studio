"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { useMotionEnabled } from "@/lib/motion";

const Aurora = dynamic(() => import("../studio/StudioScenes").then(mod => mod.HeroAurora), {
  ssr: false,
  loading: () => <div aria-hidden className="st-static-sky" />,
});

export function SkillArtwork() {
  const motion = useMotionEnabled();
  const [failed, setFailed] = useState(false);
  const onUnavailable = useCallback(() => setFailed(true), []);
  return motion && !failed ? <Aurora onUnavailable={onUnavailable} /> : <div aria-hidden className="st-static-sky" />;
}
