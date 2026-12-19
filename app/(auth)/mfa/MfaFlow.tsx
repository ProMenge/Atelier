"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { OtpInput } from "@/components/OtpInput";
import { createClient } from "@/lib/supabase/browser";

type Enrolment = { qr: string; secret: string };

/** Enrols a TOTP factor on first sign-in, then asks for the current code on every sign-in. */
export function MfaFlow({ next }: { next: string }) {
  const [supabase] = useState(createClient);
  const router = useRouter();
  const [mode, setMode] = useState<"loading" | "verify" | "enrol">("loading");
  const [factorId, setFactorId] = useState<string | null>(null);
  const [enrol, setEnrol] = useState<Enrolment | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (error) return setError("Your session has ended. Sign in again.");
      const verified = data.totp.find((f) => f.status === "verified");
      if (verified) {
        setFactorId(verified.id);
        setMode("verify");
        return;
      }
      // Clear half-finished enrolments, then start a fresh one.
      for (const f of data.all.filter((f) => f.status === "unverified")) {
        await supabase.auth.mfa.unenroll({ factorId: f.id });
      }
      const res = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Authenticator ${new Date().toISOString().slice(0, 10)}` });
      if (res.error || !res.data) return setError("We couldn't start the set-up. Refresh to try again.");
      setFactorId(res.data.id);
      setEnrol({ qr: res.data.totp.qr_code, secret: res.data.totp.secret });
      setMode("enrol");
    })();
  }, [supabase]);

  useEffect(() => {
    if (mode !== "loading") heading.current?.focus();
  }, [mode]);

  const submit = (value = code) => {
    if (!factorId || value.length !== 6) return;
    setError(null);
    start(async () => {
      const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: value });
      if (error) {
        setCode("");
        setError("That code didn't match. Codes change every 30 seconds; try the current one.");
        return;
      }
      router.replace(next);
      router.refresh();
    });
  };

  if (mode === "loading") {
    return <p className="text-ui text-mute">{error ?? "Checking your account…"}</p>;
  }

  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {mode === "enrol" ? (
        <div className="flex flex-col gap-3">
          <h1 ref={heading} tabIndex={-1} className="text-title">
            Set up your authenticator.
          </h1>
          <p className="text-ui text-mute">
            Admins sign in with a password and a code. Scan this with an authenticator app (1Password, Google
            Authenticator, Authy…), then type the 6-digit code it shows.
          </p>
          {enrol && (
            <div className="mt-4 flex flex-col items-start gap-4">
              {/* Supabase returns the QR code as an SVG data URI. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={enrol.qr} alt="QR code for your authenticator app" width={184} height={184} className="border border-rule bg-white p-2" />
              <details className="text-small text-mute">
                <summary className="inline-flex min-h-11 cursor-pointer items-center">Can&rsquo;t scan? Type the key instead</summary>
                <code className="block bg-stone p-3 break-all text-ink">{enrol.secret}</code>
              </details>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <h1 ref={heading} tabIndex={-1} className="text-title">
            Enter your code.
          </h1>
          <p className="text-ui text-mute">Open your authenticator app and type the 6-digit code for Corbel &amp; Ash.</p>
        </div>
      )}

      <OtpInput value={code} onChange={setCode} onComplete={submit} disabled={pending} />
      <p role="alert" className={error ? "text-ui" : "sr-only"}>
        {error}
      </p>
      <button type="submit" disabled={pending || code.length !== 6} className="inline-flex min-h-14 cursor-pointer items-center justify-center bg-ink px-9 text-lg text-paper disabled:opacity-60">
        {pending ? "Checking…" : "Verify"}
      </button>
    </form>
  );
}
