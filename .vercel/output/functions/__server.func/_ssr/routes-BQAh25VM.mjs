import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_react, b as require_jsx_runtime, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-Bh_f0fru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BQAh25VM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	"cover",
	"time",
	"outcomes",
	"manner",
	"letter",
	"close"
];
var STEP_LABELS = {
	cover: "جلد",
	time: "وقت",
	outcomes: "خروجی",
	manner: "قرار جلسه",
	letter: "خطاب",
	close: "آمادگی"
};
var OUTCOMES = [
	{
		n: "۰۱",
		title: "مسئله",
		text: "همان‌طور که شما تعریفش می‌کنید، نه آن‌طور که از بیرون حدس می‌زنیم."
	},
	{
		n: "۰۲",
		title: "گزینه‌ها",
		text: "فقط مسیرهایی که با واقعیت کار، بودجه و زمان شما می‌خواند."
	},
	{
		n: "۰۳",
		title: "قدم بعدی",
		text: "یک اقدام مشخص. با مسئول، و با زمان."
	}
];
function faNum(n) {
	return String(n).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit);
}
var STORAGE_KEY = "baraye-shoma-line";
function Presentation({ to, org, from, note, editing, onPreview }) {
	const [index, setIndex] = (0, import_react.useState)(0);
	const [ownLine, setOwnLine] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [rewriting, setRewriting] = (0, import_react.useState)(false);
	const [composing, setComposing] = (0, import_react.useState)(false);
	const [href, setHref] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const touch = (0, import_react.useRef)(null);
	const step = STEPS[index] ?? "cover";
	const giftLine = note || (to ? `${to}، این مقدمه برای شما تنظیم شده تا گفتگو از دقیقهٔ اول روشن باشد.` : "");
	const isRecipient = Boolean(to || org || from || note) && !editing;
	(0, import_react.useEffect)(() => {
		setIndex(0);
	}, [
		to,
		org,
		from,
		note
	]);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY) ?? "";
			if (saved) {
				setOwnLine(saved);
				setDraft(saved);
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!editing) return;
		const url = new URL(window.location.href);
		url.searchParams.delete("edit");
		if (!to) url.searchParams.delete("to");
		if (!org) url.searchParams.delete("org");
		if (!from) url.searchParams.delete("from");
		if (!note) url.searchParams.delete("note");
		setHref(url.toString());
		setCopied(false);
	}, [
		editing,
		to,
		org,
		from,
		note
	]);
	function go(nextIndex) {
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
	(0, import_react.useEffect)(() => {
		function onKey(event) {
			const tag = event.target?.tagName;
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
		} catch {}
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
	function onTouchStart(event) {
		const point = event.changedTouches[0];
		if (!point) return;
		touch.current = {
			x: point.clientX,
			y: point.clientY
		};
	}
	function onTouchEnd(event) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-dvh flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "spine pointer-events-none fixed bottom-10 top-10 z-10 hidden select-none items-center text-sm text-gold lg:flex lg:start-8",
				children: "مقدمهٔ جلسه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-10 px-5 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-3xl items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden shrink-0 font-display text-xl text-fg sm:block",
							children: "برای شما"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-1 gap-1",
							"aria-label": "بخش‌های مقدمه",
							children: STEPS.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": STEP_LABELS[id],
								"aria-current": i === index ? "step" : void 0,
								onClick: () => go(i),
								className: "flex h-11 flex-1 items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-px w-full ${i <= index ? "bg-accent" : "bg-line"}` })
							}, id))
						}),
						!isRecipient && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setComposing(true),
							className: "h-11 shrink-0 px-2 text-sm text-muted transition-transform duration-150 ease-out active:scale-[0.96]",
							children: "مخاطب"
						})
					]
				}), editing && href && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-1 flex w-full max-w-3xl items-center gap-3 border border-line bg-surface px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "shrink-0 text-xs text-gold",
							children: "لینک مخاطب"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "min-w-0 flex-1 truncate text-xs text-muted",
							dir: "ltr",
							children: href
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void copyLink(),
							className: "inline-flex h-11 shrink-0 items-center justify-center bg-accent px-4 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]",
							children: copied ? "کپی شد" : "کپی لینک"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 flex flex-1 flex-col overflow-y-auto",
				onTouchStart,
				onTouchEnd,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "sr-only",
						children: "برای شما"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sr-only",
						"aria-live": "polite",
						children: STEP_LABELS[step]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise mx-auto my-auto w-full max-w-md px-6 py-10 text-start",
						children: [
							step === "cover" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
								to,
								org,
								from,
								onOpen: next,
								onCompose: () => setComposing(true),
								showCompose: !isRecipient
							}),
							step === "time" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Time, {}),
							step === "outcomes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outcomes, {}),
							step === "manner" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Manner, {}),
							step === "letter" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Letter, {
								giftLine,
								to,
								ownLine,
								draft,
								rewriting,
								onDraft: setDraft,
								onKeep: keepLine,
								onRewrite: () => setRewriting(true)
							}),
							step === "close" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Close, {
								from,
								line: giftLine || ownLine,
								onRestart: () => setIndex(0),
								onCompose: () => setComposing(true),
								showCompose: !isRecipient
							})
						]
					}, `${step}-${giftLine}`)
				]
			}),
			step !== "cover" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 px-6 pb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-t border-line pt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: prev,
								className: "inline-flex h-12 items-center justify-center px-1 text-sm text-fg transition-transform duration-150 ease-out active:scale-[0.96]",
								children: "قبلی"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-lg text-gold",
								children: [
									faNum(index + 1),
									" / ",
									faNum(STEPS.length)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: next,
								className: "inline-flex h-12 items-center justify-center bg-accent px-5 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]",
								children: step === "close" ? "از ابتدا" : "بعدی"
							})
						]
					})
				})
			}),
			composing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {
				initialName: to,
				initialOrg: org,
				initialFrom: from,
				initialNote: note,
				onClose: () => setComposing(false),
				onPreview: (name, role, sender, line) => {
					setComposing(false);
					onPreview(name, role, sender, line);
				}
			})
		]
	});
}
function Cover({ to, org, from, onOpen, onCompose, showCompose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "مقدمهٔ جلسه"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 border-t border-fg pt-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-6xl font-medium leading-tight sm:text-7xl",
				children: "برای شما"
			})
		}),
		to ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl leading-tight",
				children: to
			}), org && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-base text-muted",
				children: org
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 max-w-sm text-lg leading-relaxed text-muted",
			children: "چند صفحه، پیش از آن‌که جلسه شروع شود. روشن، کوتاه، و درخور مخاطب."
		}),
		to && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 max-w-sm text-base leading-relaxed text-muted",
			children: "این صفحات را پیش از ورود بخوانید. موضوع، خروجی، و قرارِ جلسه این‌جاست."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-12 flex items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onOpen,
				className: "inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]",
				children: "شروع"
			}), from ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: ["از طرف ", from]
			}) : showCompose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCompose,
				className: "h-12 text-sm text-muted",
				children: "تنظیم برای مخاطب"
			})]
		})
	] });
}
function Time() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۱ — وقت"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 font-display text-5xl font-medium leading-tight",
			children: "وقت شما حساب دارد."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-lg leading-relaxed",
			children: "این مقدمه عمداً کوتاه است. تا وقتی وارد جلسه می‌شوید، موضوع و خروجی و قدم بعدی از قبل روی میز باشد."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-muted",
			children: "حرف اضافه این‌جا جایی ندارد."
		})
	] });
}
function Outcomes() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۲ — خروجی"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 font-display text-5xl font-medium leading-tight",
			children: "سه چیز باید روشن شود."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 border-b border-line",
			children: OUTCOMES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[3rem_1fr] gap-3 border-t border-line py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-2xl text-gold",
					children: item.n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-base font-medium",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-base leading-relaxed text-muted",
					children: item.text
				})] })]
			}, item.n))
		})
	] });
}
function Manner() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۳ — قرار"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 font-display text-5xl font-medium leading-tight",
			children: "در جلسه چه می‌گذرد."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-lg leading-relaxed",
			children: "اول صورت‌مسئله را از زبان شما می‌شنویم. پیشنهاد را بعد از آن می‌دهیم، و فقط به اندازه‌ای که بشود انجامش داد."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 border-t border-fg pt-4 font-display text-3xl leading-tight",
			children: "قولِ نسنجیده نمی‌دهیم."
		})
	] });
}
function Letter({ giftLine, to, ownLine, draft, rewriting, onDraft, onKeep, onRewrite }) {
	if (giftLine) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: to ? `خطاب به ${to}` : "۰۴ — خطاب"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			dir: "auto",
			className: "mt-6 font-display text-4xl font-medium leading-tight sm:text-5xl",
			children: giftLine
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-base leading-relaxed text-muted",
			children: "لازم نیست همین‌جا پاسخ دهید. در جلسه وقتش هست."
		})
	] });
	if (ownLine && !rewriting) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۴ — خطاب"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-base text-muted",
			children: "جمله‌ای که برای مخاطب مانده است."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			dir: "auto",
			className: "mt-4 font-display text-4xl font-medium leading-tight",
			children: ownLine
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onRewrite,
			className: "mt-8 h-11 text-sm text-muted",
			children: "ویرایش جمله"
		})
	] });
	const ready = draft.replace(/\s+/g, " ").trim().length >= 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۴ — خطاب"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 font-display text-5xl font-medium leading-tight",
			children: "یک خط برای مخاطب."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-muted",
			children: "رسمی و روشن. همان جمله‌ای که دوست دارید اولِ صفحه ببیند."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			value: draft,
			onChange: (event) => onDraft(event.target.value.slice(0, 180)),
			rows: 3,
			maxLength: 180,
			placeholder: "جلسه را با صورت‌مسئلهٔ شما شروع می‌کنیم، نه با معرفی خودمان.",
			className: "mt-6 w-full resize-none border-b border-line bg-transparent pb-3 text-start font-display text-3xl leading-tight text-fg placeholder:text-muted focus:border-accent focus:outline-none"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onKeep,
			disabled: !ready,
			className: "mt-6 inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-40",
			children: "ثبت جمله"
		})
	] });
}
function Close({ from, line, onRestart, onCompose, showCompose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-gold",
			children: "۰۵ — آمادگی"
		}),
		line && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			dir: "auto",
			className: "mt-6 font-display text-2xl leading-tight text-gold",
			children: [
				"«",
				line,
				"»"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-6 font-display text-6xl font-medium leading-tight",
			children: "آماده‌ایم."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-sm text-base leading-relaxed text-muted",
			children: from ? `${from} هر زمان که مناسب بدانید گفتگو را از همین نقطه شروع می‌کند.` : "هر زمان که مناسب بدانید، گفتگو را از همین نقطه شروع می‌کنیم."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 flex items-center gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onRestart,
				className: "inline-flex h-12 items-center justify-center bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]",
				children: "از ابتدا"
			}), showCompose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCompose,
				className: "h-12 text-sm text-muted",
				children: "تنظیم برای مخاطب"
			})]
		})
	] });
}
function Composer({ initialName, initialOrg, initialFrom, initialNote, onClose, onPreview }) {
	const fromId = (0, import_react.useId)();
	const nameId = (0, import_react.useId)();
	const orgId = (0, import_react.useId)();
	const noteId = (0, import_react.useId)();
	const fromRef = (0, import_react.useRef)(null);
	const [sender, setSender] = (0, import_react.useState)(initialFrom);
	const [name, setName] = (0, import_react.useState)(initialName);
	const [role, setRole] = (0, import_react.useState)(initialOrg);
	const [sentence, setSentence] = (0, import_react.useState)(initialNote);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		fromRef.current?.focus();
	}, []);
	function submit(event) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex flex-col overflow-y-auto bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "inline-flex h-11 items-center self-start text-sm text-muted",
					children: "بازگشت"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-sm text-gold",
					children: "ارسال"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-5xl font-medium leading-tight",
					children: "تنظیم برای مخاطب."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-base leading-relaxed text-muted",
					children: "نام، سمت، و یک جمله. لینکی که می‌سازید همان چیزی است که طرف مقابل باز می‌کند."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: fromId,
					label: "از طرف",
					value: sender,
					placeholder: "نام مجموعه",
					maxLength: 48,
					inputRef: fromRef,
					onChange: setSender
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: nameId,
					label: "مخاطب",
					value: name,
					placeholder: "نام و نام خانوادگی",
					maxLength: 48,
					onChange: setName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: orgId,
					label: "سمت یا شرکت",
					value: role,
					placeholder: "مدیر محصول",
					maxLength: 64,
					onChange: setRole
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: noteId,
					className: "mt-6 flex flex-col gap-2 text-sm text-muted",
					children: ["جملهٔ افتتاح", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: noteId,
						value: sentence,
						rows: 3,
						maxLength: 180,
						placeholder: "جلسه را با صورت‌مسئلهٔ شما شروع می‌کنیم.",
						onChange: (event) => setSentence(event.target.value),
						className: "resize-none border-b border-line bg-transparent pb-3 font-display text-3xl leading-tight text-fg placeholder:text-muted focus:border-accent focus:outline-none"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-accent",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "mt-8 inline-flex h-12 items-center justify-center self-start bg-accent px-6 text-sm font-medium text-on-accent transition-transform duration-150 ease-out active:scale-[0.96]",
					children: "پیش‌نمایش مخاطب"
				})
			]
		})
	});
}
function Field({ id, label, value, placeholder, maxLength, onChange, inputRef }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		htmlFor: id,
		className: "mt-6 flex flex-col gap-2 text-sm text-muted",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			ref: inputRef,
			value,
			maxLength,
			autoComplete: "off",
			placeholder,
			onChange: (event) => onChange(event.target.value),
			className: "h-12 border-b border-line bg-transparent font-display text-3xl text-fg placeholder:text-muted focus:border-accent focus:outline-none"
		})]
	});
}
function Home() {
	const search = Route.useSearch();
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, {
		to: search.to,
		org: search.org,
		from: search.from,
		note: search.note,
		editing: search.edit,
		onPreview: (to, org, from, note) => {
			navigate({
				to: "/",
				search: {
					to,
					org,
					from,
					note,
					edit: true
				}
			});
		}
	});
}
export { Home as component };
