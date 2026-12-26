import { useEffect, useState } from "react";
import { useGT } from "gt-react";

type MascotState = "walk" | "dance" | "sleep";

export function PixelMascot({ compact = false }: { compact?: boolean }) {
  const gt = useGT();
  const [state, setState] = useState<MascotState>("walk");

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- timer samples the browser media session while this mascot is mounted.
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (navigator.mediaSession?.playbackState === "playing") {
        setState("dance");
      } else {
        setState((current) => (current === "dance" ? "walk" : "sleep"));
      }
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <button
      type="button"
      data-pixel-mascot="true"
      data-pixel-mascot-compact={compact ? "true" : undefined}
      data-mascot-state={state}
      aria-label={gt("Pixel mascot: {state}. Click to dance.", { state })}
      onClick={() => setState(state === "dance" ? "walk" : "dance")}
    >
      <span data-pixel-mascot-part="sprite" aria-hidden="true">
        <span data-pixel-mascot-part="ear-left" />
        <span data-pixel-mascot-part="ear-right" />
        <span data-pixel-mascot-part="face" />
        <span data-pixel-mascot-part="eye-left" />
        <span data-pixel-mascot-part="eye-right" />
        <span data-pixel-mascot-part="scarf" />
      </span>
    </button>
  );
}
