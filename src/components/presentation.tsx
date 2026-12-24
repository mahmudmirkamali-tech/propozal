import { useEffect, useId, useRef, useState, type FormEvent, type RefObject, type TouchEvent } from "react";

const STEPS = ["cover", "time", "outcomes", "manner", "letter", "close"] as const;
type StepId = (typeof STEPS)[number];

const STEP_LABELS: Record<StepId, string> = {
  cover: "جلد",
  time: "وقت",
  outcomes: "خروجی",
  manner: "قرار جلسه",
  letter: "خطاب",
  close: "آمادگی",
};

const OUTCOMES = [
  {
    n: "۰۱",
    title: "مسئله",
    text: "همان‌طور که شما تعریفش می‌کنید، نه آن‌طور که از بیرون حدس می‌زنیم.",
  },
  {
    n: "۰۲",
    title: "گزینه‌ها",
    text: "فقط مسیرهایی که با واقعیت کار، بودجه و زمان شما می‌خواند.",
  },
  {
    n: "۰۳",
    title: "قدم بعدی",
    text: "یک اقدام مشخص. با مسئول، و با زمان.",
  },
];

function faNum(n: number) {
  return String(n).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit);
}

const STORAGE_KEY = "baraye-shoma-line";

type Props = {
  to: string;
  org: string;
  from: string;
  note: string;
  editing: boolean;
  onPreview: (to: string, org: string, from: string, note: string) => void;
};

export function Presentation({ to, org, from, note, editing, onPreview }: Props) {
  const [index, setIndex] = useState(0);
  const [ownLine, setOwnLine] = useState("");
  const [draft, setDraft] = useState("");
  const [rewriting, setRewriting] = useState(false);
  const [composing, setComposing] = useState(false);
  const [href, setHref] = useState("");
  const [copied, setCopied] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const step = STEPS[index] ?? "cover";
  const giftLine =
    note || (to ? `${to}، این مقدمه برای شما تنظیم شده تا گفتگو از دقیقهٔ اول روشن باشد.` : "");
  const isGift = Boolean(to || org || from || note);
  const isRecipient = isGift && !editing;

  useEffect(() => {
    setIndex(0);
  }, [to, org, from, note]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) ?? "";
      if (saved) {
        setOwnLine(saved);
        setDraft(saved);
      }
    } catch {
      /* private mode */
    }
  }, []);

  useEffect(() => {
    if (!editing) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("edit");
    if (!to) url.searchParams.delete("to");
    if (!org) url.searchParams.delete("org");
    if (!from) url.searchParams.delete("from");
    if (!note) url.searchParams.delete("note");
    setHref(url.toString());
    setCopied(false);
  }, [editing, to, org, from, note]);

  function go(nextIndex: number) {
    setIndex(Math.max(0, Math.min(STEPS.length - 1, nextIndex)));
  }

  function next() {
    if (step === "close") {
      setIndex(0);
      return;
    }
    go(index + 1);
  }

  function prev() {
    go(index - 1);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (tag === "BUTTON" && (event.key === "Enter" || event.key === " ")) return;
      if (composing) {
        if (event.key === "Escape") setComposing(false);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "Enter") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowRight" || event.key === "Backspace") {
        event.preventDefault();
        prev();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function keepLine() {
    const clean = draft.replace(/\s+/g, " ").trim().slice(0, 180);
    if (clean.length < 2) return;
    setOwnLine(clean);
    setDraft(clean);
    setRewriting(false);
    try {
      localStorage.setItem(STORAGE_KEY, clean);
    } catch {
      /* ignore */
    }
    go(STEPS.indexOf("close"));
  }

  async function copyLink() {
    if (!href) return;
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function onTouchStart(event: TouchEvent) {
    const point = event.changedTouches[0];
    if (!point) return;
    touch.current = { x: point.clientX, y: point.clientY };
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touch.current;
    const point = event.changedTouches[0];
    touch.current = null;
    if (!start || !point || composing) return;
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  }

  return (
    <div className="relative flex min-h-dvh flex-col">
      <p className="spine pointer-events-none fixed bottom-10 top-10 z-10 hidden select-none items-center text-sm text-gold lg:flex lg:start-8">
        مقدمهٔ جلسه
      </p>

      <header className="relative z-10 px-5 pt-4">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
          <p className="hidden shrink-0 font-display text-xl text-fg sm:block">برای شما</p>
          <div className="flex flex-1 gap-1" aria-label="بخش‌های مقدمه">
            {STEPS.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-label={STEP_LABELS[id]}
                aria-current={i === index ? "step" : undefined}
                onClick={() => go(i)}
                className="flex h-11 flex-1 items-center"
              >
                <span className={`block h-px w-full ${i <= index ? "bg-accent" : "bg-line"}`} />
              </button>
            ))}
          </div>
          {!isRecipient && (
            <button
              type="button"
              onClick={() => setComposing(true)}
              className="h-11 shrink-0 px-2 text-sm text-muted transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              مخاطب
            </button>
          )}
        </div>
        {editing && href && (
          <div className="mx-auto mt-1 flex w-full max-w-3xl items-center gap-3 border border-line bg-surface px-3 py-2">
            <p className="shrink-0 text-xs text-gold">لینک مخاطب</p>
            <p className="min-w-0 flex-1 truncate text-xs text-muted" dir="ltr">
              {href}
            </p>
            <button
              type="button"
              onClick={() => void copyLink()}
              className="inline-flex h-11 shrink-0 items-center justify-center bg-accent px-4 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              {copied ? "کپی شد" : "کپی لینک"}
            </button>
          </div>
        )}
      </header>

      <main
        className="relative z-10 flex flex-1 flex-col overflow-y-auto"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <h1 className="sr-only">برای شما</h1>
        <div className="sr-only" aria-live="polite">
          {STEP_LABELS[step]}
        </div>
        <div key={`${step}-${giftLine}`} className="rise mx-auto my-auto w-full max-w-md px-6 py-10 text-start">
          {step === "cover" && (
            <Cover
              to={to}
              org={org}
              from={from}
              onOpen={next}
              onCompose={() => setComposing(true)}
              showCompose={!isRecipient}
            />
          )}
          {step === "time" && <Time />}
          {step === "outcomes" && <Outcomes />}
          {step === "manner" && <Manner />}
          {step === "letter" && (
            <Letter
              giftLine={giftLine}
              to={to}
              ownLine={ownLine}
              draft={draft}
              rewriting={rewriting}
              onDraft={setDraft}
              onKeep={keepLine}
              onRewrite={() => setRewriting(true)}
            />
          )}
          {step === "close" && (
            <Close
              from={from}
              line={giftLine || ownLine}
              onRestart={() => setIndex(0)}
              onCompose={() => setComposing(true)}
              showCompose={!isRecipient}
            />
          )}
        </div>
      </main>

      {step !== "cover" && (
        <footer className="relative z-10 px-6 pb-6">
          <div className="mx-auto w-full max-w-md">
            <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
              <button
                type="button"
                onClick={prev}
                className="inline-flex h-12 items-center justify-center px-1 text-sm text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                قبلی
              </button>
              <p className="font-display text-lg text-gold">
                {faNum(index + 1)} / {faNum(STEPS.length)}
              </p>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-12 items-center justify-center bg-accent px-5 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                {step === "close" ? "از ابتدا" : "بعدی"}
              </button>
            </div>
          </div>
        </footer>
      )}

      {composing && (
        <Composer
          initialName={to}
          initialOrg={org}
          initialFrom={from}
          initialNote={note}
          onClose={() => setComposing(false)}
          onPreview={(name, role, sender, line) => {
            setComposing(false);
            onPreview(name, role, sender, line);
          }}
        />
      )}
    </div>
  );
}

function Cover({
  to,
  org,
  from,
  onOpen,
  onCompose,
  showCompose,
}: {
  to: string;
  org: string;
  from: string;
  onOpen: () => void;
  onCompose: () => void;
  showCompose: boolean;
}) {
  return (
    <>
      <p className="text-sm text-gold">مقدمهٔ جلسه</p>
      <div className="mt-8 border-t border-fg pt-8">
        <h2 className="font-display text-6xl font-medium leading-tight sm:text-7xl">برای شما</h2>
      </div>
      {to ? (
        <div className="mt-8">
          <p className="font-display text-3xl leading-tight">{to}</p>
          {org && <p className="mt-1 text-base text-muted">{org}</p>}
        </div>
      ) : (
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
          چند صفحه، پیش از آن‌که جلسه شروع شود. روشن، کوتاه، و درخور مخاطب.
        </p>
      )}
      {to && (
        <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
          این صفحات را پیش از ورود بخوانید. موضوع، خروجی، و قرارِ جلسه این‌جاست.
        </p>
      )}
      <div className="mt-12 flex items-end justify-between gap-4">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          شروع
        </button>
        {from ? (
          <p className="text-sm text-muted">از طرف {from}</p>
        ) : (
          showCompose && (
            <button type="button" onClick={onCompose} className="h-12 text-sm text-muted">
              تنظیم برای مخاطب
            </button>
          )
        )}
      </div>
    </>
  );
}

function Time() {
  return (
    <>
      <p className="text-sm text-gold">۰۱ — وقت</p>
      <h2 className="mt-6 font-display text-5xl font-medium leading-tight">وقت شما حساب دارد.</h2>
      <p className="mt-6 text-lg leading-relaxed">
        این مقدمه عمداً کوتاه است. تا وقتی وارد جلسه می‌شوید، موضوع و خروجی و قدم بعدی از قبل روی میز باشد.
      </p>
      <p className="mt-4 text-base leading-relaxed text-muted">حرف اضافه این‌جا جایی ندارد.</p>
    </>
  );
}

function Outcomes() {
  return (
    <>
      <p className="text-sm text-gold">۰۲ — خروجی</p>
      <h2 className="mt-6 font-display text-5xl font-medium leading-tight">سه چیز باید روشن شود.</h2>
      <div className="mt-8 border-b border-line">
        {OUTCOMES.map((item) => (
          <div key={item.n} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-line py-4">
            <span className="font-display text-2xl text-gold">{item.n}</span>
            <span>
              <span className="block text-base font-medium">{item.title}</span>
              <span className="mt-1 block text-base leading-relaxed text-muted">{item.text}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Manner() {
  return (
    <>
      <p className="text-sm text-gold">۰۳ — قرار</p>
      <h2 className="mt-6 font-display text-5xl font-medium leading-tight">در جلسه چه می‌گذرد.</h2>
      <p className="mt-6 text-lg leading-relaxed">
        اول صورت‌مسئله را از زبان شما می‌شنویم. پیشنهاد را بعد از آن می‌دهیم، و فقط به اندازه‌ای که بشود انجامش داد.
      </p>
      <p className="mt-8 border-t border-fg pt-4 font-display text-3xl leading-tight">قولِ نسنجیده نمی‌دهیم.</p>
    </>
  );
}

function Letter({
  giftLine,
  to,
  ownLine,
  draft,
  rewriting,
  onDraft,
  onKeep,
  onRewrite,
}: {
  giftLine: string;
  to: string;
  ownLine: string;
  draft: string;
  rewriting: boolean;
  onDraft: (value: string) => void;
  onKeep: () => void;
  onRewrite: () => void;
}) {
  if (giftLine) {
    return (
      <>
        <p className="text-sm text-gold">{to ? `خطاب به ${to}` : "۰۴ — خطاب"}</p>
        <h2 dir="auto" className="mt-6 font-display text-4xl font-medium leading-tight sm:text-5xl">
          {giftLine}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted">لازم نیست همین‌جا پاسخ دهید. در جلسه وقتش هست.</p>
      </>
    );
  }

  if (ownLine && !rewriting) {
    return (
      <>
        <p className="text-sm text-gold">۰۴ — خطاب</p>
        <p className="mt-6 text-base text-muted">جمله‌ای که برای مخاطب مانده است.</p>
        <h2 dir="auto" className="mt-4 font-display text-4xl font-medium leading-tight">
          {ownLine}
        </h2>
        <button type="button" onClick={onRewrite} className="mt-8 h-11 text-sm text-muted">
          ویرایش جمله
        </button>
      </>
    );
  }

  const ready = draft.replace(/\s+/g, " ").trim().length >= 2;

  return (
    <>
      <p className="text-sm text-gold">۰۴ — خطاب</p>
      <h2 className="mt-6 font-display text-5xl font-medium leading-tight">یک خط برای مخاطب.</h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        رسمی و روشن. همان جمله‌ای که دوست دارید اولِ صفحه ببیند.
      </p>
      <textarea
        value={draft}
        onChange={(event) => onDraft(event.target.value.slice(0, 180))}
        rows={3}
        maxLength={180}
        placeholder="جلسه را با صورت‌مسئلهٔ شما شروع می‌کنیم، نه با معرفی خودمان."
        className="mt-6 w-full resize-none border-b border-line bg-transparent pb-3 text-start font-display text-3xl leading-tight text-fg placeholder:text-muted focus:border-accent focus:outline-none"
      />
      <button
        type="button"
        onClick={onKeep}
        disabled={!ready}
        className="mt-6 inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40"
      >
        ثبت جمله
      </button>
    </>
  );
}

function Close({
  from,
  line,
  onRestart,
  onCompose,
  showCompose,
}: {
  from: string;
  line: string;
  onRestart: () => void;
  onCompose: () => void;
  showCompose: boolean;
}) {
  return (
    <>
      <p className="text-sm text-gold">۰۵ — آمادگی</p>
      {line && (
        <p dir="auto" className="mt-6 font-display text-2xl leading-tight text-gold">
          «{line}»
        </p>
      )}
      <h2 className="mt-6 font-display text-6xl font-medium leading-tight">آماده‌ایم.</h2>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
        {from
          ? `${from} هر زمان که مناسب بدانید گفتگو را از همین نقطه شروع می‌کند.`
          : "هر زمان که مناسب بدانید، گفتگو را از همین نقطه شروع می‌کنیم."}
      </p>
      <div className="mt-10 flex items-center gap-6">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          از ابتدا
        </button>
        {showCompose && (
          <button type="button" onClick={onCompose} className="h-12 text-sm text-muted">
            تنظیم برای مخاطب
          </button>
        )}
      </div>
    </>
  );
}

function Composer({
  initialName,
  initialOrg,
  initialFrom,
  initialNote,
  onClose,
  onPreview,
}: {
  initialName: string;
  initialOrg: string;
  initialFrom: string;
  initialNote: string;
  onClose: () => void;
  onPreview: (name: string, org: string, sender: string, note: string) => void;
}) {
  const fromId = useId();
  const nameId = useId();
  const orgId = useId();
  const noteId = useId();
  const fromRef = useRef<HTMLInputElement>(null);
  const [sender, setSender] = useState(initialFrom);
  const [name, setName] = useState(initialName);
  const [role, setRole] = useState(initialOrg);
  const [sentence, setSentence] = useState(initialNote);
  const [error, setError] = useState("");

  useEffect(() => {
    fromRef.current?.focus();
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const cleanFrom = sender.replace(/\s+/g, " ").trim().slice(0, 48);
    const cleanName = name.replace(/\s+/g, " ").trim().slice(0, 48);
    const cleanOrg = role.replace(/\s+/g, " ").trim().slice(0, 64);
    const cleanNote = sentence.replace(/\s+/g, " ").trim().slice(0, 180);
    if (!cleanName && cleanNote.length < 2 && !cleanFrom) {
      setError("دست‌کم نام مجموعه، نام مخاطب، یا یک جمله را بنویسید.");
      return;
    }
    if (cleanNote.length === 1) {
      setError("جمله را کامل‌تر بنویسید، یا خالی بگذارید.");
      return;
    }
    onPreview(cleanName, cleanOrg, cleanFrom, cleanNote);
  }

  return (
    <div className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-bg">
      <form onSubmit={submit} className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-8">
        <button type="button" onClick={onClose} className="inline-flex h-11 items-center self-start text-sm text-muted">
          بازگشت
        </button>
        <p className="mt-8 text-sm text-gold">ارسال</p>
        <h2 className="mt-3 font-display text-5xl font-medium leading-tight">تنظیم برای مخاطب.</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          نام، سمت، و یک جمله. لینکی که می‌سازید همان چیزی است که طرف مقابل باز می‌کند.
        </p>
        <Field
          id={fromId}
          label="از طرف"
          value={sender}
          placeholder="نام مجموعه"
          maxLength={48}
          inputRef={fromRef}
          onChange={setSender}
        />
        <Field
          id={nameId}
          label="مخاطب"
          value={name}
          placeholder="نام و نام خانوادگی"
          maxLength={48}
          onChange={setName}
        />
        <Field
          id={orgId}
          label="سمت یا شرکت"
          value={role}
          placeholder="مدیر محصول"
          maxLength={64}
          onChange={setRole}
        />
        <label htmlFor={noteId} className="mt-6 flex flex-col gap-2 text-sm text-muted">
          جملهٔ افتتاح
          <textarea
            id={noteId}
            value={sentence}
            rows={3}
            maxLength={180}
            placeholder="جلسه را با صورت‌مسئلهٔ شما شروع می‌کنیم."
            onChange={(event) => setSentence(event.target.value)}
            className="resize-none border-b border-line bg-transparent pb-3 font-display text-3xl leading-tight text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </label>
        {error && <p className="mt-4 text-sm text-accent">{error}</p>}
        <button
          type="submit"
          className="mt-8 inline-flex h-12 items-center justify-center self-start bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          پیش‌نمایش مخاطب
        </button>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  placeholder,
  maxLength,
  onChange,
  inputRef,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  maxLength: number;
  onChange: (value: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  return (
    <label htmlFor={id} className="mt-6 flex flex-col gap-2 text-sm text-muted">
      {label}
      <input
        id={id}
        ref={inputRef}
        value={value}
        maxLength={maxLength}
        autoComplete="off"
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 border-b border-line bg-transparent font-display text-3xl text-fg placeholder:text-muted focus:border-accent focus:outline-none"
      />
    </label>
  );
}
