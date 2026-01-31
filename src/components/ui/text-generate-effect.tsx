"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";

// Hydration-safe hook
const emptySubscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(emptySubscribe, () => true, () => false);

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate();
  const isClient = useIsClient();
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (isClient && scope.current) {
      animate(
        "span",
        {
          opacity: 1,
          filter: filter ? "blur(0px)" : "none",
        },
        {
          duration: duration,
          delay: stagger(0.1),
        }
      );
    }
  }, [scope, animate, isClient, filter, duration]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className="opacity-0"
              style={{
                filter: filter ? "blur(10px)" : "none",
              }}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.div>
    );
  };

  if (!isClient) {
    return (
      <div className={cn("font-bold", className)}>
        <div className="leading-snug tracking-tight">{words}</div>
      </div>
    );
  }

  return (
    <div className={cn("font-bold", className)}>
      <div className="leading-snug tracking-tight">{renderWords()}</div>
    </div>
  );
};
