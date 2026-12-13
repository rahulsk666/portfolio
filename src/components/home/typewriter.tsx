"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Phase = "typing" | "holding" | "deleting";

type TypewriterProps = {
  words: readonly string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  holdDuration?: number;
};

export function Typewriter({
  words,
  className,
  typeSpeed = 40,
  deleteSpeed = 22,
  holdDuration = 2000,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [phase, setPhase] = useState<Phase>("holding");

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;

    const word = words[wordIndex];
    let timeout: number | undefined;

    if (phase === "holding") {
      timeout = window.setTimeout(() => setPhase("deleting"), holdDuration);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = window.setTimeout(
          () => setText(word.slice(0, text.length - 1)),
          deleteSpeed,
        );
      } else {
        setWordIndex((index) => (index + 1) % words.length);
        setPhase("typing");
      }
    } else if (phase === "typing") {
      if (text.length < word.length) {
        timeout = window.setTimeout(
          () => setText(word.slice(0, text.length + 1)),
          typeSpeed,
        );
      } else {
        setPhase("holding");
      }
    }

    return () => {
      if (timeout) window.clearTimeout(timeout);
    };
  }, [
    phase,
    text,
    wordIndex,
    words,
    typeSpeed,
    deleteSpeed,
    holdDuration,
    reduceMotion,
  ]);

  return (
    <span className={className}>
      <span aria-hidden="true">{text}</span>
      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.06em] animate-blink bg-lime motion-reduce:animate-none"
        />
      )}
      <span className="sr-only">{words[0]}</span>
    </span>
  );
}
