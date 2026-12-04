import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import { streamRequest } from "./stream";

// Typing pace for revealed text. The model sends text in large bursts, so we
// buffer it and reveal it steadily instead of in jumps.
const BASE_CHARS_PER_SEC = 65; // calm reading pace (~13 words/sec)
const CATCH_UP_SECONDS = 6; // a large backlog is cleared within about this long

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Next reveal point: move forward by `step` chars, then finish the current word. */
const nextBoundary = (text, from, step) => {
  let i = Math.min(text.length, from + Math.max(1, Math.floor(step)));
  const limit = Math.min(text.length, i + 16);
  while (i < limit && !/\s/.test(text[i])) i++;
  return i;
};

/**
 * Streams generated text from `path` and reveals it at a steady typing pace.
 * `content` is the visible text; `loading` stays true until it is fully shown.
 * Leaving the page (or starting a new run) cancels the request, and the server
 * then skips saving that unfinished result.
 */
export function useStreamedText(path) {
  const { getToken } = useAuth();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const controllerRef = useRef(null);
  const targetRef = useRef(""); // everything received so far
  const shownRef = useRef(0); // how many chars are visible
  const doneRef = useRef(false); // network finished
  const frameRef = useRef(0);
  const lastTimeRef = useRef(0);

  const stopTyping = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
  };

  const tick = useCallback((now) => {
    const dt = Math.min(0.1, (now - (lastTimeRef.current || now)) / 1000);
    lastTimeRef.current = now;

    const target = targetRef.current;
    const backlog = target.length - shownRef.current;

    if (backlog > 0) {
      const speed = Math.max(BASE_CHARS_PER_SEC, backlog / CATCH_UP_SECONDS);
      shownRef.current = nextBoundary(target, shownRef.current, speed * dt);
      setContent(target.slice(0, shownRef.current));
    }

    if (doneRef.current && shownRef.current >= targetRef.current.length) {
      frameRef.current = 0;
      setLoading(false);
      return;
    }
    frameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(
    () => () => {
      controllerRef.current?.abort();
      stopTyping();
    },
    []
  );

  const run = useCallback(
    async (body) => {
      controllerRef.current?.abort();
      stopTyping();
      const controller = new AbortController();
      controllerRef.current = controller;

      const instant = prefersReducedMotion();
      targetRef.current = "";
      shownRef.current = 0;
      doneRef.current = false;
      lastTimeRef.current = 0;
      setContent("");
      setLoading(true);
      if (!instant) frameRef.current = requestAnimationFrame(tick);

      try {
        await streamRequest(path, {
          token: await getToken(),
          body,
          signal: controller.signal,
          onText: (text) => {
            targetRef.current = text;
            if (instant) setContent(text);
          },
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error(error.message || "Something went wrong. Try again.");
        }
      } finally {
        if (controllerRef.current === controller) {
          doneRef.current = true;
          // Reduced motion (or nothing to type): finish immediately.
          if (instant || !frameRef.current) {
            setContent(targetRef.current);
            setLoading(false);
          }
        }
      }
    },
    [path, getToken, tick]
  );

  return { content, loading, run };
}
