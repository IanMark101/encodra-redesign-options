"use client";

/**
 * Login / Register / Claim forms, mirroring the production auth flow:
 *  - Login: username + password + reCAPTCHA (RecaptchaBox in production)
 *  - Register: full name, gender, username, PH mobile, password, activation code, referrer username (no reCAPTCHA)
 *  - Claim: auto-shown in production when /api/auth/login returns 409 NEEDS_CLAIM
 *    (username + registered mobile + new password + reCAPTCHA). Preview: /auth?claim=1
 * Design preview only — submit validates, then shows a notice instead of calling the API.
 */

import { useEffect, useId, useRef, useState } from "react";
import { Eye, EyeSlash, Info, WarningCircle } from "@phosphor-icons/react";

type Mode = "login" | "register" | "claim";
type Tone = "dark" | "light";

type Field = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  help?: string;
  validate: (v: string) => string | null;
  format?: (v: string) => string;
  options?: string[];
};

const required = (label: string) => (v: string) => (v.trim() ? null : `Enter your ${label.toLowerCase()}.`);

const fields: Record<Mode, Field[]> = {
  login: [
    { name: "username", label: "Username", autoComplete: "username", validate: required("Username") },
    { name: "password", label: "Password", type: "password", autoComplete: "current-password", validate: required("Password") },
  ],
  register: [
    { name: "fullName", label: "Full name", autoComplete: "name", validate: required("Full name") },
    {
      name: "gender",
      label: "Gender",
      options: ["Male", "Female"],
      validate: (v) => (v ? null : "Choose your gender."),
    },
    {
      name: "username",
      label: "Username",
      autoComplete: "username",
      help: "This also becomes your referral link.",
      validate: (v) =>
        !v.trim() ? "Choose a username." : /^[a-zA-Z0-9_]{3,}$/.test(v) ? null : "Use at least 3 letters, numbers, or underscores.",
    },
    {
      name: "mobile",
      label: "Mobile number",
      type: "tel",
      inputMode: "numeric",
      autoComplete: "tel-national",
      placeholder: "09XXXXXXXXX",
      validate: (v) => (/^09\d{9}$/.test(v) ? null : "Enter an 11-digit Philippine number that starts with 09."),
      format: (v) => v.replace(/\D/g, "").slice(0, 11),
    },
    { name: "password", label: "Password", type: "password", autoComplete: "new-password", validate: required("Password") },
    {
      name: "code",
      label: "Activation code",
      placeholder: "ENC-XXXX-XXXX",
      autoComplete: "off",
      help: "Single-use. Get it from the member who invited you.",
      validate: (v) => (/^ENC-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(v) ? null : "Enter the code as ENC-XXXX-XXXX."),
      // Auto-formats as people type or paste: "ab12cd34" → "ENC-AB12-CD34"
      format: (v) => {
        const up = v.toUpperCase().replace(/[^A-Z0-9]/g, "");
        if ("ENC".startsWith(up)) return up;
        const raw = (up.startsWith("ENC") ? up.slice(3) : up).slice(0, 8);
        return `ENC-${raw.slice(0, 4)}${raw.length > 4 ? `-${raw.slice(4)}` : ""}`;
      },
    },
    {
      name: "referrer",
      label: "Referrer's username",
      autoComplete: "off",
      help: "The username of the member who invited you.",
      validate: required("Referrer's username"),
    },
  ],
  claim: [
    { name: "username", label: "Username", autoComplete: "username", validate: required("Username") },
    {
      name: "mobile",
      label: "Registered mobile number",
      type: "tel",
      inputMode: "numeric",
      autoComplete: "tel-national",
      placeholder: "09XXXXXXXXX",
      validate: (v) => (/^09\d{9}$/.test(v) ? null : "Enter the 11-digit number registered to your account."),
      format: (v) => v.replace(/\D/g, "").slice(0, 11),
    },
    { name: "password", label: "New password", type: "password", autoComplete: "new-password", validate: required("New password") },
  ],
};

const tones: Record<Tone, Record<string, string>> = {
  dark: {
    tabs: "bg-panel-2",
    tabOn: "bg-panel text-ink shadow-sm",
    tabOff: "text-mist hover:text-ink",
    label: "text-ink",
    help: "text-mist",
    input: "border-line bg-bg text-ink placeholder:text-mist/60 focus:border-accent",
    inputErr: "border-[#ff4d57]",
    err: "text-[#ff6b73]",
    btn: "bg-brand text-white hover:bg-brand-hover",
    captcha: "border-line text-mist",
    note: "bg-panel-2 text-mist",
    link: "text-accent",
  },
  light: {
    tabs: "border-b border-[var(--rule)]",
    tabOn: "text-[var(--ink)] after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-[var(--red)]",
    tabOff: "text-[var(--muted)] hover:text-[var(--ink)]",
    label: "text-[var(--ink)]",
    help: "text-[var(--muted)]",
    input: "border-[var(--rule)] bg-[var(--sheet)] text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--ink)]",
    inputErr: "border-[var(--red)]",
    err: "text-[var(--red)]",
    btn: "bg-[var(--red)] text-white hover:bg-[var(--red-deep)]",
    captcha: "border-[var(--rule)] text-[var(--muted)]",
    note: "bg-[var(--paper)] text-[var(--muted)]",
    link: "text-[var(--red)]",
  },
};

const submitLabel: Record<Mode, string> = { login: "Log in", register: "Create account", claim: "Set password and log in" };

export function AuthForm({ tone }: { tone: Tone }) {
  const t = tones[tone];
  const [mode, setMode] = useState<Mode>("login");
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [showPw, setShowPw] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [kicked, setKicked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  // Read ?tab=register, ?ref=username, ?claim=1, ?kicked=1 on the client
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("claim") === "1") setMode("claim");
    else if (q.get("tab") === "register" || q.get("ref")) setMode("register");
    if (q.get("ref")) setValues((v) => ({ ...v, referrer: q.get("ref") ?? "" }));
    setKicked(q.get("kicked") === "1");
  }, []);

  const switchMode = (m: Mode) => {
    setMode(m);
    setErrors({});
    setNotice(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("claim");
    if (m === "register") url.searchParams.set("tab", "register");
    else url.searchParams.delete("tab");
    window.history.replaceState(null, "", url);
  };

  const list = fields[mode];

  const onBlur = (f: Field) => setErrors((e) => ({ ...e, [f.name]: f.validate(values[f.name] ?? "") }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string | null> = {};
    list.forEach((f) => (next[f.name] = f.validate(values[f.name] ?? "")));
    setErrors(next);
    const firstBad = list.find((f) => next[f.name]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad.name}"]`)?.focus();
      setNotice(null);
      return;
    }
    setNotice("This is a design preview, so the form isn't connected yet. In the live app this signs you in.");
  };

  return (
    <div>
      {mode !== "claim" ? (
        <div role="tablist" aria-label="Account" className={`grid grid-cols-2 ${tone === "dark" ? "gap-1 rounded-2xl p-1" : ""} ${t.tabs}`}>
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              type="button"
              aria-selected={mode === m}
              onClick={() => switchMode(m)}
              className={`press relative h-12 cursor-pointer text-[15px] font-semibold ${tone === "dark" ? "rounded-xl" : ""} ${mode === m ? t.tabOn : t.tabOff}`}
            >
              {m === "login" ? "Log in" : "Register"}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <h2 className="font-display font-bric text-2xl font-bold">Set up your account</h2>
          <p className={`mt-2 leading-relaxed ${t.help}`}>
            Your account moved to the new Encodra. Confirm your registered mobile number and choose a new password. You only do this once.
          </p>
        </div>
      )}

      {kicked && mode === "login" && (
        <p role="alert" className={`mt-5 flex gap-2.5 rounded-xl px-4 py-3 text-sm ${t.note}`}>
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
          You were signed out because your account was opened on another device. Log in again to continue here.
        </p>
      )}

      <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 space-y-5" key={mode}>
        <div className={mode === "register" ? "grid gap-5 sm:grid-cols-2" : "space-y-5"}>
          {list.map((f) => {
            const id = `${uid}-${f.name}`;
            const err = errors[f.name];
            const describedBy = [f.help ? `${id}-help` : null, err ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
            const wide = mode === "register" && ["code", "referrer", "fullName", "username"].includes(f.name);
            const isPw = f.type === "password";
            return (
              <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
                <label htmlFor={id} className={`block text-sm font-semibold ${t.label}`}>
                  {f.label}
                </label>
                <div className="relative mt-1.5">
                  {f.options ? (
                    <select
                      id={id}
                      name={f.name}
                      value={values[f.name] ?? ""}
                      onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                      onBlur={() => onBlur(f)}
                      aria-invalid={!!err}
                      aria-describedby={describedBy}
                      className={`h-12 w-full cursor-pointer appearance-none rounded-xl border px-4 text-base outline-none transition-colors ${t.input} ${err ? t.inputErr : ""}`}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={id}
                      name={f.name}
                      type={isPw ? (showPw ? "text" : "password") : (f.type ?? "text")}
                      inputMode={f.inputMode}
                      autoComplete={f.autoComplete}
                      autoCapitalize={f.name === "fullName" ? "words" : "off"}
                      spellCheck={false}
                      placeholder={f.placeholder}
                      value={values[f.name] ?? ""}
                      onChange={(e) => {
                        const v = f.format ? f.format(e.target.value) : e.target.value;
                        setValues((s) => ({ ...s, [f.name]: v }));
                        if (err) setErrors((x) => ({ ...x, [f.name]: f.validate(v) }));
                      }}
                      onBlur={() => onBlur(f)}
                      aria-invalid={!!err}
                      aria-describedby={describedBy}
                      className={`h-12 w-full rounded-xl border px-4 text-base outline-none transition-colors ${isPw ? "pr-12" : ""} ${
                        f.name === "code" ? "font-mono tracking-[0.12em] uppercase" : ""
                      } ${t.input} ${err ? t.inputErr : ""}`}
                    />
                  )}
                  {isPw && (
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      aria-label={showPw ? "Hide password" : "Show password"}
                      aria-pressed={showPw}
                      className={`absolute right-1 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-lg ${t.help}`}
                    >
                      {showPw ? <EyeSlash size={20} /> : <Eye size={20} />}
                    </button>
                  )}
                </div>
                {f.help && !err && (
                  <p id={`${id}-help`} className={`mt-1.5 text-sm ${t.help}`}>
                    {f.help}
                  </p>
                )}
                {err && (
                  <p id={`${id}-err`} className={`mt-1.5 flex items-center gap-1.5 text-sm font-medium ${t.err}`}>
                    <WarningCircle size={16} weight="fill" aria-hidden />
                    {err}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {mode !== "register" && (
          <div className={`flex h-[78px] items-center justify-center rounded-xl border border-dashed text-sm ${t.captcha}`}>
            reCAPTCHA check appears here in the live app
          </div>
        )}

        {mode === "register" && (
          <p className={`flex gap-2.5 rounded-xl px-4 py-3 text-sm leading-relaxed ${t.note}`}>
            <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
            No code yet? Ask the member who invited you or an authorized reseller. Codes aren&apos;t sold on this website.
          </p>
        )}

        <button type="submit" className={`press h-13 w-full cursor-pointer rounded-xl py-3.5 text-base font-semibold ${t.btn}`}>
          {submitLabel[mode]}
        </button>

        <p role="status" aria-live="polite" className={`text-center text-sm ${t.help}`}>
          {notice}
        </p>
      </form>

      <p className={`mt-2 text-center text-[15px] ${t.help}`}>
        {mode === "login" && (
          <>
            New to Encodra?{" "}
            <button type="button" onClick={() => switchMode("register")} className={`cursor-pointer font-semibold hover:underline ${t.link}`}>
              Register with your code
            </button>
          </>
        )}
        {mode === "register" && (
          <>
            Already a member?{" "}
            <button type="button" onClick={() => switchMode("login")} className={`cursor-pointer font-semibold hover:underline ${t.link}`}>
              Log in
            </button>
          </>
        )}
        {mode === "claim" && (
          <button type="button" onClick={() => switchMode("login")} className={`cursor-pointer font-semibold hover:underline ${t.link}`}>
            Back to log in
          </button>
        )}
      </p>
    </div>
  );
}
