"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

// Sampurasun is the Sundanese greeting, from West Java where the owner studied.
const WORDS = ["Halo", "Sampurasun", "Hola", "Bonjour", "Ciao", "Hello"];
const FINAL = WORDS[WORDS.length - 1];
const STEP_MS = 180;
const KEY = "greeted";

/** Cycles through greetings once per session, then rests on "Hello". Server HTML is always "Hello". */
export const Greeting = () => {
  const reduced = useReducedMotion();
  const [word, setWord] = useState(FINAL);

  useEffect(() => {
    if (reduced || sessionStorage.getItem(KEY)) return;
    let index = -1;
    const timer = setInterval(() => {
      index += 1;
      setWord(WORDS[index]);
      if (index === WORDS.length - 1) {
        clearInterval(timer);
        sessionStorage.setItem(KEY, "1");
      }
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <>
      <span data-greeting aria-hidden="true">
        {word}
      </span>
      <span className="sr-only">{FINAL}</span>
    </>
  );
};
