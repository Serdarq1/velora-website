"use client";

import { type FormEvent, useRef, useState } from "react";

import type { SiteCopy } from "./view";

type Props = { slug: string; googleHref: string | null; t: SiteCopy };

/** Everyone sees the same two choices, whatever rating they have in mind: Google forbids steering only happy clients to it. */
export default function ReviewButton({ slug, googleHref, t }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const r = t.review;

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const phone = String(form.get("phone") ?? "");
    if (!rating) return setProblem(r.needRating);
    if (phone.replace(/\D/g, "").length < 9) return setProblem(r.needPhone);
    setProblem("");
    setState("sending");
    try {
      const response = await fetch(`/api/booking/salons/${encodeURIComponent(slug)}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, phone, comment: String(form.get("comment") ?? "") }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setState("sent");
    } catch {
      setProblem(r.failed);
      setState("idle");
    }
  };
  const google = googleHref ? <a className="review-google" href={googleHref} target="_blank" rel="noopener noreferrer">{r.google}</a> : null;

  return (
    <>
      <button type="button" className="button review-open" onClick={() => dialog.current?.showModal()}>{r.open}</button>
      <dialog ref={dialog} className="review-box" aria-labelledby="review-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="review-inner">
          <button type="button" className="review-close" aria-label={t.close} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          <h2 id="review-title">{state === "sent" ? r.thanks : r.title}</h2>
          {state === "sent" ? (
            <div role="status"><p>{r.after}</p>{google}</div>
          ) : (
            <form onSubmit={send} noValidate>
              <fieldset>
                <legend>{r.rating}</legend>
                <div className="review-stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n}>
                      <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} / 5`} />
                      <svg viewBox="0 0 20 20" width="36" height="36" fill={n <= rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden>
                        <path d="M10 2.4l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2L2.500 7.900l5.200-.7z" />
                      </svg>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>{r.comment}<textarea name="comment" rows={4} maxLength={1000} /></label>
              <label>{r.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={30} aria-describedby="review-phone" /></label>
              <p id="review-phone" className="review-hint">{r.phoneHint}</p>
              <p role="alert" className="review-problem">{problem}</p>
              <div className="review-actions">
                <button type="submit" className="button" disabled={state === "sending"}>{state === "sending" ? r.sending : r.send}</button>
                {google}
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
