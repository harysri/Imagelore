// client/src/Pages/Home.jsx
import React, { useEffect, useState } from "react";
import {
  Wand2,
  FileText,
  Volume2,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Image as ImageIcon,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const [activeTool, setActiveTool] = useState(0);

  const tools = [
    {
      key: "text-image",
      tab: "Text to image",
      icon: <Wand2 className="w-4 h-4" />,
      kicker: "Describe it, render it",
      title: "Type a scene and get the frame",
      desc: "Write the picture you have in mind — light, subject, mood — and Stable Diffusion XL renders it in seconds. Every render lands in your private gallery, ready to download.",
      surface: "bg-brand-pink",
      cta: "Open the studio",
      to: "/imagecreation",
      image: {
        src: "/img/quiraing-ridge.jpg",
        alt: "A green ridge and cliff above a valley at sunrise, Isle of Skye",
        caption: "Rendered · Quiraing, Isle of Skye",
      },
    },
    {
      key: "image-text",
      tab: "Image to description",
      icon: <FileText className="w-4 h-4" />,
      kicker: "Upload, then read",
      title: "A second pair of eyes for any image",
      desc: "Drop in a photograph, a diagram, or a screenshot. Gemini reads what is actually there and writes it back as a description you can reuse for alt text, captions, or notes.",
      surface: "bg-brand-yellow",
      cta: "Describe an image",
      to: "/imagecreation",
      image: {
        src: "/img/golden-gate.jpg",
        alt: "The Golden Gate Bridge seen from a cliff edge, two towers over cold blue water",
        caption: "Described · Golden Gate from the cliff edge",
      },
    },
    {
      key: "image-voice",
      tab: "Image to voice",
      icon: <Volume2 className="w-4 h-4" />,
      kicker: "Listen instead of reading",
      title: "Narration that plays over the picture",
      desc: "The description becomes spoken audio through Kokoro, so an image can be listened to. Useful for accessibility passes, audio guides, and anyone who would rather hear it.",
      surface: "bg-brand-green",
      cta: "Hear an image",
      to: "/imagecreation",
      image: {
        src: "/img/image-to-voice.jpg",
        alt: "Black over-ear headphones against a bright yellow background",
        caption: "Narrated · through headphones",
      },
    },
    {
      key: "askademia",
      tab: "Askademia",
      icon: <Sparkles className="w-4 h-4" />,
      kicker: "The study half",
      title: "A tutor that shows the working",
      desc: "Ask about an equation, a reaction, or a treaty. Askademia answers in steps with the reasoning kept visible, so you can follow it rather than copy it.",
      surface: "bg-brand-violet text-white",
      cta: "Try Askademia",
      to: "/askademia",
      image: {
        src: "/img/askademia-library.jpg",
        alt: "Two students reading a textbook together",
        caption: "Studied · working through a lesson",
      },
    },
  ];

  const toolCount = tools.length;
  const [paused, setPaused] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // The panel cycles on its own until you choose: hovering or tabbing into the
  // section holds it, and picking a tool stops the cycle for good.
  useEffect(() => {
    if (paused || !autoAdvance) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActiveTool((i) => (i + 1) % toolCount);
    }, 2000);

    return () => window.clearInterval(id);
  }, [paused, autoAdvance, activeTool, toolCount]);

  // Reveal blocks as they come into view. The observer only ever adds a class,
  // and anything already on screen (the hero) animates straight away.
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const capabilities = [
    {
      name: "Text to image",
      desc: "Prompt-driven rendering on Stable Diffusion XL, with the prompt kept alongside the output.",
      tag: "Hugging Face",
    },
    {
      name: "Image to description",
      desc: "Vision analysis that names objects, layout, and detail instead of guessing at a caption.",
      tag: "Gemini 2.5",
    },
    {
      name: "Image to voice",
      desc: "Natural speech generated from the description, playable in the browser over the image.",
      tag: "Kokoro TTS",
    },
    {
      name: "Askademia",
      desc: "A subject tutor for maths, science, and history, with worked answers rather than summaries.",
      tag: "Gemini",
    },
    {
      name: "Your gallery",
      desc: "Saved renders scoped to your account, behind a JWT session and a reset flow by one-time code.",
      tag: "Private",
    },
  ];

  const subjects = [
    { name: "Mathematics", examples: "quadratics, derivatives, statistics" },
    { name: "Science", examples: "photosynthesis, forces, reactions" },
    { name: "History", examples: "timelines, treaties, figures" },
  ];

  const session = [
    {
      time: "0:00",
      title: "Pick a tool",
      desc: "Image to description, because the photograph already exists and the words do not.",
    },
    {
      time: "0:04",
      title: "Upload the file",
      desc: "One 6 MB JPG straight off a phone. No cropping, no model settings, no prompt syntax.",
    },
    {
      time: "0:12",
      title: "Read what came back",
      desc: "A description that names the bridge, its two towers, and the water underneath — clean enough to use as alt text.",
    },
    {
      time: "0:27",
      title: "Send it to voice",
      desc: "The same description becomes 22 seconds of speech, played over the photograph.",
    },
    {
      time: "0:43",
      title: "Ask a follow-up",
      desc: "Askademia picks up the session and answers how the bridge was built, step by step.",
    },
    {
      time: "1:02",
      title: "Leave with the lot",
      desc: "Image, description, and audio sit in your gallery, scoped to your account.",
    },
  ];

  const audio = [8, 14, 21, 11, 18, 7, 13, 20, 10, 16, 8, 12];

  return (
    <div className="page">
      {/* Hero */}
      <section className="shell pt-6 pb-14 md:pt-10 md:pb-20">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8 items-start">
          <div className="md:col-span-7">
            <span className="eyebrow reveal">
              Image studio · narration · tutor
            </span>

            <h1
              className="display mt-6 reveal"
              style={{ "--reveal-delay": "70ms" }}
            >
              A picture is only
              <br />
              the start of the
              <br />
              <span className="text-orange-deep">story.</span>
            </h1>

            <p
              className="lead mt-8 max-w-xl reveal"
              style={{ "--reveal-delay": "140ms" }}
            >
              ImageLore works both directions. Describe what you cannot draw and
              get the image back. Hand over what you already have and get the
              words, the narration, and a study session out of it.
            </p>

            <div
              className="flex flex-wrap items-center gap-4 mt-9 reveal"
              style={{ "--reveal-delay": "210ms" }}
            >
              <Link to="/signup" className="btn btn-primary">
                Start creating
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="btn-link">
                Ask a study question
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              className="flex flex-wrap gap-x-8 gap-y-2 mt-12 pt-6 border-t border-ink-12 reveal"
              style={{ "--reveal-delay": "280ms" }}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                SDXL rendering
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                Gemini vision
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                Kokoro speech
              </span>
            </div>
          </div>

          {/* Specimen board — the prompt and the picture it produced */}
          <div className="md:col-span-5 relative">
            <div
              className="bg-brand-pink rounded-stage p-6 pb-16 reveal"
              style={{ "--reveal-delay": "120ms" }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-70">
                text → image
              </p>
              <p className="mt-4 font-display text-[28px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                “snow on a ridge at midnight, the Milky Way overhead, one meteor
                crossing”
              </p>
            </div>

            <div
              className="bg-white border border-ink-12 rounded-panel p-6 -mt-10 ml-6 mr-[-8px] shadow-card relative reveal"
              style={{ "--reveal-delay": "220ms" }}
            >
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-ink-50" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-50">
                  render 04 · 1024 × 1024
                </span>
              </div>
              <img
                src="/img/night-ridge.jpg"
                alt="A snow-covered mountain ridge under the Milky Way at midnight, one meteor crossing the sky"
                width={1100}
                height={733}
                decoding="async"
                className="mt-4 w-full aspect-[3/2] object-cover rounded-soft"
              />
              <p className="mt-4 text-sm text-ink-70">
                Saved to your gallery before the page reloads.
              </p>
            </div>

            <div
              className="bg-brand-green rounded-panel p-5 mt-4 -mr-4 reveal"
              style={{ "--reveal-delay": "320ms" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-70">
                  image → voice
                </span>
                <Volume2 className="w-4 h-4 text-ink-70" />
              </div>
              <div className="mt-3 flex items-center gap-1">
                {[10, 18, 26, 14, 22, 8, 16, 24, 12, 20, 6, 15].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-ink/40 meter"
                    style={{ height: `${h}px`, animationDelay: `${i * 90}ms` }}
                  />
                ))}
                <span className="ml-2 font-mono text-[11px] text-ink-70">
                  0:14
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="shell pb-14 md:pb-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <h2 className="h2 md:col-span-5 reveal">
            Two directions,
            <br />
            one workspace.
          </h2>
          <div
            className="md:col-span-6 md:col-start-7 space-y-5 text-ink-70 text-[17px] leading-relaxed reveal"
            style={{ "--reveal-delay": "90ms" }}
          >
            <p>
              Most image tools assume you arrive with nothing and want
              something. Plenty of the time it is the other way round: the
              picture exists and you need words for it — alt text, a caption, a
              voiceover, a note in a report.
            </p>
            <p>
              ImageLore keeps both halves in the same place. The render, the
              description, the audio, and the study answer all come from one
              account, and nothing you upload is used to train a model.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities — a ruled list, not a card grid */}
      <section className="shell pb-14 md:pb-20">
        <div className="flex items-end justify-between gap-6 mb-10 reveal">
          <h2 className="h2 max-w-xl">What you can do here</h2>
          <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-50 pb-3">
            Five tools
          </span>
        </div>

        <div className="border-t border-ink-12">
          {capabilities.map((item, i) => (
            <div
              key={item.name}
              className="grid md:grid-cols-12 gap-x-8 gap-y-2 py-7 border-b border-ink-12 group hover:bg-paper transition-colors duration-200 -mx-4 px-4 rounded-soft reveal"
              style={{ "--reveal-delay": `${i * 50}ms` }}
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.03em]">
                  {item.name}
                </h3>
              </div>
              <p className="md:col-span-5 text-ink-70 leading-relaxed">
                {item.desc}
              </p>
              <span className="md:col-span-3 md:text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50 self-center">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Tools switcher — replaces the carousel */}
      <section className="shell pb-14 md:pb-20">
        <div
          className="grid md:grid-cols-12 gap-10 md:gap-8 items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="md:col-span-4">
            <h2 className="h3 reveal">Four ways in</h2>
            <p className="text-ink-70 mt-3 mb-8 leading-relaxed">
              Pick a tool and read what it actually does. Left alone, the panel
              moves on by itself.
            </p>

            <div
              className="flex flex-col gap-1 reveal"
              style={{ "--reveal-delay": "60ms" }}
            >
              {tools.map((tool, i) => (
                <button
                  key={tool.key}
                  onClick={() => {
                    setActiveTool(i);
                    setAutoAdvance(false);
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-soft text-left transition-colors duration-200 ${
                    i === activeTool
                      ? "bg-ink text-white"
                      : "text-ink-70 hover:bg-paper"
                  }`}
                >
                  {tool.icon}
                  <span className="text-sm font-medium">{tool.tab}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div
              key={tools[activeTool].key}
              className={`${tools[activeTool].surface} rounded-plate p-5 md:p-7 animate-rise-in`}
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                  tools[activeTool].key === "askademia"
                    ? "text-white/70"
                    : "text-ink-70"
                }`}
              >
                {tools[activeTool].kicker}
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.35rem,1rem+1.1vw,1.9rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
                {tools[activeTool].title}
              </h3>
              <p
                className={`mt-3 max-w-lg text-[15px] leading-relaxed ${
                  tools[activeTool].key === "askademia"
                    ? "text-white/80"
                    : "text-ink-70"
                }`}
              >
                {tools[activeTool].desc}
              </p>

              <figure className="mt-5">
                <img
                  src={tools[activeTool].image.src}
                  alt={tools[activeTool].image.alt}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-28 sm:h-36 object-cover rounded-soft"
                />
                <figcaption
                  className={`mt-3 font-mono text-[11px] uppercase tracking-[0.14em] ${
                    tools[activeTool].key === "askademia"
                      ? "text-white/60"
                      : "text-ink-50"
                  }`}
                >
                  {tools[activeTool].image.caption}
                </figcaption>
              </figure>
              <Link
                to={tools[activeTool].to}
                className={`mt-6 inline-flex items-center gap-2 font-medium border-b pb-0.5 transition-colors ${
                  tools[activeTool].key === "askademia"
                    ? "text-white border-white/40 hover:border-white"
                    : "text-ink border-ink-50 hover:border-ink"
                }`}
              >
                {tools[activeTool].cta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center justify-between mt-4 px-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                {activeTool + 1} of {tools.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setActiveTool((activeTool - 1 + toolCount) % toolCount);
                    setAutoAdvance(false);
                  }}
                  className="w-10 h-10 rounded-full border border-ink-12 flex items-center justify-center text-ink hover:border-ink-50 transition-colors"
                  aria-label="Previous tool"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </button>
                <button
                  onClick={() => {
                    setActiveTool((activeTool + 1) % toolCount);
                    setAutoAdvance(false);
                  }}
                  className="w-10 h-10 rounded-full border border-ink-12 flex items-center justify-center text-ink hover:border-ink-50 transition-colors"
                  aria-label="Next tool"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
          Photography from Unsplash, free under the Unsplash licence
        </p>
      </section>

      {/* One session, start to finish */}
      <section className="shell pb-14 md:pb-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-end mb-10">
          <h2 className="h2 md:col-span-6 reveal">How a session works</h2>
          <p
            className="md:col-span-5 md:col-start-8 text-ink-70 leading-relaxed reveal"
            style={{ "--reveal-delay": "90ms" }}
          >
            One real run, from a photo on a phone to a description, a narration,
            and a question answered. Nothing to install and no settings on the
            way through.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-6">
            <ol className="border-t border-ink-12">
              {session.map((moment, i) => (
                <li
                  key={moment.time}
                  className="grid grid-cols-[58px_1fr] sm:grid-cols-[72px_1fr] gap-4 sm:gap-6 py-5 border-b border-ink-12 reveal"
                  style={{ "--reveal-delay": `${i * 60}ms` }}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50 pt-1.5">
                    {moment.time}
                  </span>
                  <div>
                    <h3 className="font-display text-[19px] font-semibold tracking-[-0.03em]">
                      {moment.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-70 leading-relaxed max-w-md">
                      {moment.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div
            className="md:col-span-5 md:col-start-8 reveal"
            style={{ "--reveal-delay": "120ms" }}
          >
            <div className="panel">
              <div className="flex items-center justify-between">
                <span className="label mb-0">Session 6f2a</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                  1:02 elapsed
                </span>
              </div>

              <img
                src="/img/golden-gate.jpg"
                alt="The Golden Gate Bridge seen from a cliff edge, two towers over cold blue water"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="mt-4 w-full aspect-[4/3] object-cover rounded-soft"
              />

              <div className="mt-5 hairline pt-5">
                <span className="label">Sent in</span>
                <p className="font-mono text-[12px] text-ink-70">
                  golden-gate.jpg · 6.1 MB · 4032 × 3024
                </p>
              </div>

              <div className="mt-5 hairline pt-5">
                <span className="label">Description</span>
                <p className="text-[15px] leading-relaxed text-ink-70">
                  “A red suspension bridge crossing cold blue water, seen from a
                  cliff above the bay. Two towers, one long shadow on the
                  surface below.”
                </p>
              </div>

              <div className="mt-5 hairline pt-5">
                <div className="flex items-center justify-between">
                  <span className="label mb-0">Voice</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
                    0:22 · Kokoro
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1">
                  {audio.map((h, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-ink/25"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Askademia */}
      <section className="shell pb-14 md:pb-20">
        <div className="bg-paper-warm rounded-stage p-7 md:p-14 reveal">
          <div className="grid md:grid-cols-12 gap-10 md:gap-8">
            <div
              className="md:col-span-5 reveal"
              style={{ "--reveal-delay": "80ms" }}
            >
              <span className="eyebrow">Askademia</span>
              <h2 className="h3 mt-5">The tutor half of ImageLore</h2>
              <p className="mt-4 text-ink-70 leading-relaxed max-w-md">
                Same account, different desk. Ask about an equation, a reaction,
                or an event and get the working laid out rather than a paragraph
                of summary.
              </p>
              <Link
                to="/signup"
                className="mt-8 inline-flex items-center gap-2 font-medium text-ink border-b border-ink-50 pb-0.5 hover:border-orange-deep hover:text-orange-deep transition-colors"
              >
                Open a free account
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              className="md:col-span-6 md:col-start-7 reveal"
              style={{ "--reveal-delay": "160ms" }}
            >
              <div className="border-t border-ink-12">
                {subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="py-5 border-b border-ink-12 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                  >
                    <h3 className="font-display text-[20px] font-semibold tracking-[-0.03em]">
                      {subject.name}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-50">
                      {subject.examples}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Free · instant answers · any hour
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="shell pb-14 md:pb-20">
        <div className="bg-ink rounded-plate px-7 py-12 md:px-14 md:py-16 reveal">
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <h2 className="h2 md:col-span-7 text-white">
              Bring an idea.
              <br />
              Leave with a picture.
            </h2>
            <div className="md:col-span-4 md:col-start-9">
              <p className="text-white/70 leading-relaxed mb-6">
                Free to start. No card, no model setup, no prompt library to
                learn first.
              </p>
              <Link to="/signup" className="btn btn-primary w-full sm:w-auto">
                Create your account
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
