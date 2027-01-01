"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Widget = {
  render: (container: HTMLElement, options: {
    sitekey: string;
    action: string;
    appearance: "interaction-only";
    "response-field": false;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

function turnstile() {
  return (window as Window & { turnstile?: Widget }).turnstile;
}

export function ContactVerification({ siteKey, onToken, reset }: {
  siteKey: string;
  onToken: (token: string) => void;
  reset: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => {
    if (widget.current !== null) turnstile()?.remove(widget.current);
    widget.current = null;
  }, []);

  useEffect(() => {
    if (widget.current !== null) turnstile()?.reset(widget.current);
  }, [reset]);

  return (
    <div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => {
          const api = turnstile();
          if (!api || !container.current || widget.current !== null) return;
          widget.current = api.render(container.current, {
            sitekey: siteKey,
            action: "contact",
            appearance: "interaction-only",
            "response-field": false,
            callback: (token) => {
              onToken(token);
              setFailed(false);
            },
            "expired-callback": () => onToken(""),
            "error-callback": () => {
              onToken("");
              setFailed(true);
            },
          });
        }}
        onError={() => setFailed(true)}
      />
      <div ref={container} />
      {failed && <p role="alert" className="text-sm text-accent-orange">Security verification is unavailable. Reload the page or contact us by email.</p>}
    </div>
  );
}
