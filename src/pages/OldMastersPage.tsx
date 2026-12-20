import { useEffect, useRef, useState, type ReactNode } from "react";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider, Star } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";
import {
  aspectRatios,
  inspirationPrompts,
  masters,
  moods,
  type AspectRatioId,
  type Master,
} from "../data/masters";
import { buildPrompt } from "../lib/prompt-builder";

function StepHeader({
  step,
  title,
  copy,
}: {
  step: string;
  title: string;
  copy: string;
}) {
  return (
    <header className="text-center">
      <p className="tracked text-[0.55rem] text-gold/70">{step}</p>
      <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.14em] uppercase sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-relaxed text-muted sm:text-base">
        {copy}
      </p>
    </header>
  );
}

function MasterCard({
  master,
  selected,
  onSelect,
}: {
  master: Master;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`group flex flex-col bg-obsidian-raised p-4 transition duration-500 sm:p-5 ${
        selected
          ? "border border-gold/70 lantern-glow"
          : "border border-gold/15 hover:border-gold/45"
      }`}
    >
      <button type="button" onClick={onSelect} aria-pressed={selected} className="text-left">
        <img
          src={master.representativeArtwork}
          alt={`${master.artworkTitle} by ${master.name}`}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.015]"
        />
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-3">
            {selected && <Star className="h-2.5 w-2.5 text-gold" />}
            <h3
              className={`font-display text-2xl tracking-[0.1em] uppercase ${
                selected ? "text-gold-bright" : "text-ivory/85 group-hover:text-gold-bright"
              }`}
            >
              {master.name}
            </h3>
          </div>
          <p className="mt-2 font-body text-xs text-muted">{master.lifespan}</p>
          <p className="mt-3 font-serif text-lg text-ivory/70 italic">{master.title}</p>
          <p className="tracked mt-4 text-[0.45rem] text-gold/60">
            {master.keywords.join(" • ")}
          </p>
        </div>
      </button>
      <p className="mt-3 font-body text-[0.65rem] leading-relaxed text-muted/80">
        <span className="text-ivory/70 italic">{master.artworkTitle}</span> — {master.name}.{" "}
        {master.publicDomainStatus}.
      </p>
    </article>
  );
}

function GoldButton({
  children,
  onClick,
  disabled,
  large,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  large?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`tracked border border-gold/45 text-gold transition hover:border-gold hover:bg-gold/10 hover:text-gold-bright disabled:cursor-not-allowed disabled:border-gold/15 disabled:text-gold/25 ${
        large ? "px-10 py-6 text-[0.62rem] sm:px-16" : "px-7 py-4 text-[0.52rem]"
      }`}
    >
      {children}
    </button>
  );
}

export function OldMastersPage() {
  const [masterId, setMasterId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [ratio, setRatio] = useState<AspectRatioId>("portrait");
  const [mood, setMood] = useState<string>(moods[0]);
  const [crafted, setCrafted] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const master = masters.find((item) => item.id === masterId) ?? null;
  const canCreate = Boolean(master) && prompt.trim().length > 0;

  useEffect(() => {
    if (crafted) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [crafted]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const craft = () => {
    if (!master || !prompt.trim()) return;
    setCrafted(buildPrompt({ master, description: prompt, mood, ratio }));
    setCopied(false);
  };

  const copyPrompt = async () => {
    if (!crafted) return;
    try {
      await navigator.clipboard.writeText(crafted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const startAnother = () => {
    setPrompt("");
    setCrafted(null);
    setMood(moods[0]);
    setCopied(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="pb-24">
      <DocumentTitle title="Old Masters AI — Old Masters, New Visions | Saint & Specter" />
      <PageHeader
        compact
        eyebrow="Old Masters AI"
        title="Old Masters, New Visions"
        intro="The Librarian has selected nine Masters of the strange, sublime, sacred, and fantastic. Choose one, offer your vision, and see it shaped into a prompt for the AI image generator of your choice."
      />

      <section className="mx-auto max-w-6xl px-6 pt-10 pb-4">
        <StepHeader
          step="Step I"
          title="Choose a Master"
          copy="Select an artist whose visual language will guide your creation."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {masters.map((item) => (
            <MasterCard
              key={item.id}
              master={item}
              selected={item.id === masterId}
              onSelect={() => setMasterId(item.id)}
            />
          ))}
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6 py-16" />

      <section className="mx-auto max-w-3xl px-6 pb-4">
        <StepHeader
          step="Step II"
          title="Describe Your Vision"
          copy="What would you have the Master envision?"
        />
        <div className="mt-12">
          <label htmlFor="vision" className="sr-only">
            Describe your vision
          </label>
          <textarea
            id="vision"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={5}
            placeholder="A lone traveler approaches an immense ruined cathedral beneath a storm-filled sky…"
            className="w-full resize-none border border-gold/25 bg-ivory/5 px-6 py-6 font-body text-base leading-relaxed text-ivory placeholder:text-muted/70 focus:border-gold/60 focus:outline-none sm:text-lg"
          />
          <p className="mt-4 font-body text-xs leading-relaxed text-muted">
            Describe the subject, setting, characters, mood, or moment you wish
            to see. You do not need to describe the Master&rsquo;s
            style&mdash;we will take care of that.
          </p>
          <div className="mt-10 text-center">
            <p className="tracked text-[0.5rem] text-gold/65">Need a Spark?</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {inspirationPrompts.map((idea) => (
                <li key={idea}>
                  <button
                    type="button"
                    onClick={() => setPrompt(idea)}
                    className="border border-gold/20 px-5 py-3 font-body text-xs text-ivory/75 italic transition hover:border-gold/50 hover:text-gold-bright"
                  >
                    {idea}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6 py-16" />

      <section className="mx-auto max-w-3xl px-6 pb-4">
        <StepHeader
          step="Step III"
          title="Shape the Vision"
          copy="A few final choices before the prompt is prepared."
        />
        <div className="mt-12">
          <p className="tracked text-center text-[0.5rem] text-gold/65">Aspect</p>
          <div className="mt-7 flex flex-wrap items-end justify-center gap-8 sm:gap-14">
            {aspectRatios.map((item) => {
              const active = item.id === ratio;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRatio(item.id)}
                  aria-pressed={active}
                  className="group flex flex-col items-center gap-4"
                >
                  <span
                    className={`${item.box} border transition-colors duration-500 ${
                      active ? "border-gold bg-gold/10" : "border-gold/25 group-hover:border-gold/60"
                    }`}
                  />
                  <span
                    className={`tracked text-[0.45rem] ${
                      active ? "text-gold-bright" : "text-gold/55"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-16">
          <p className="tracked text-center text-[0.5rem] text-gold/65">Mood</p>
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {moods.map((item) => {
              const active = item === mood;
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setMood(item)}
                    aria-pressed={active}
                    className={`tracked border px-5 py-3 text-[0.45rem] transition ${
                      active
                        ? "border-gold/70 text-gold-bright"
                        : "border-gold/20 text-gold/55 hover:border-gold/45 hover:text-gold"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Divider className="mx-auto max-w-3xl px-6 py-16" />

      <section className="mx-auto max-w-3xl px-6">
        <div className="border border-gold/20 bg-ivory/5 px-6 py-14 text-center sm:px-14">
          <div className="grid gap-10 text-left sm:grid-cols-2">
            <div>
              <p className="tracked text-[0.5rem] text-gold/65">Your Master</p>
              <p className="mt-4 font-display text-2xl tracking-[0.08em] text-ivory uppercase">
                {master ? master.name : "—"}
              </p>
              <p className="mt-2 font-body text-xs text-muted">
                {master ? `${master.title} · ${master.lifespan}` : "No Master chosen"}
              </p>
            </div>
            <div>
              <p className="tracked text-[0.5rem] text-gold/65">Your Vision</p>
              <p className="mt-4 font-body text-base leading-relaxed text-ivory/85 italic">
                {prompt.trim() || "Your description will appear here."}
              </p>
            </div>
            <div>
              <p className="tracked text-[0.5rem] text-gold/65">Format</p>
              <p className="mt-4 font-body text-sm text-ivory/85 capitalize">{ratio}</p>
            </div>
            <div>
              <p className="tracked text-[0.5rem] text-gold/65">Mood</p>
              <p className="mt-4 font-body text-sm text-ivory/85">{mood}</p>
            </div>
          </div>
          <div className="mt-14">
            <GoldButton large disabled={!canCreate} onClick={craft}>
              Craft the Prompt
            </GoldButton>
            <p className="mx-auto mt-7 max-w-md font-body text-xs leading-relaxed text-muted italic">
              {canCreate
                ? "The Archive will translate your vision through the visual language of your chosen Master."
                : "Choose a Master and describe your vision to begin."}
            </p>
          </div>
        </div>
      </section>

      <div ref={resultRef} className="scroll-mt-24">
        {crafted && master && (
          <section className="mx-auto max-w-3xl px-6 pt-24">
            <StepHeader
              step="Step IV"
              title="Your Master Prompt"
              copy="The Librarian has prepared your vision. Copy the prompt below and take it to the image generator of your choice."
            />
            <div className="mt-12 border border-gold/30 bg-charcoal px-6 py-10 sm:px-10">
              <p className="font-body text-base leading-loose text-ivory/90">{crafted}</p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <GoldButton onClick={copyPrompt}>
                {copied ? "Copied to Clipboard" : "Copy Prompt"}
              </GoldButton>
              <GoldButton onClick={startAnother}>Start Another Vision</GoldButton>
            </div>
            <div className="mt-16 border-t border-gold/12 pt-10">
              <p className="tracked text-[0.5rem] text-gold/65">Where Do I Use This?</p>
              <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-muted">
                Copy your prompt and paste it into the image generator you
                already use or prefer&mdash;ChatGPT, Midjourney, Gemini, Adobe
                Firefly, Leonardo, or any other compatible AI image-generation
                tool. These are named for reference only; Saint &amp; Specter is
                not affiliated with or endorsed by them.
              </p>
            </div>
          </section>
        )}
      </div>

      <Divider className="mx-auto max-w-3xl px-6 py-16" />

      <section className="mx-auto max-w-3xl px-6 pb-12 text-center">
        <p className="tracked text-[0.55rem] text-gold/70">About the Experience</p>
        <h2 className="silver-text mt-4 font-display text-3xl tracking-[0.14em] uppercase sm:text-4xl">
          The Art of Translation
        </h2>
        <div className="mx-auto mt-10 max-w-2xl space-y-6 font-body text-base leading-relaxed text-ivory/80">
          <p>
            Old Masters AI explores what happens when the visual traditions of
            art history meet modern generative tools.
          </p>
          <p>
            Choose one of the Masters selected by the Librarian, describe a
            scene of your own imagining, and Saint &amp; Specter will translate
            your idea into a detailed image prompt shaped by that Master&rsquo;s
            visual language.
          </p>
          <p>
            Rather than instructing an image generator to imitate an artist by
            name, the prompt draws upon characteristics of the selected
            Master&rsquo;s work—such as medium, composition, line, light, color,
            atmosphere, perspective, and form—and applies them to your vision.
          </p>
          <p>
            Copy the finished prompt and use it with the AI image generator of
            your choice. Saint &amp; Specter does not generate or host the
            resulting artwork.
          </p>
          <p>
            The Master serves as a point of departure, not a request for
            imitation. The goal is to explore historical visual traditions as a
            creative vocabulary for making something new. Any resulting image is
            newly generated and is neither an original work by the historical
            artist nor a reproduction of an existing artwork.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl space-y-6 font-body text-base leading-relaxed text-ivory/80">
          <h3 className="silver-text text-center font-display text-3xl tracking-[0.14em] uppercase sm:text-4xl">
            AI-Assisted Creation &amp; Responsible Use
          </h3>
          <p>
            Old Masters AI is an experiment in artistic interpretation,
            education, and creative exploration. It invites visitors to encounter
            the visual traditions of historical artists not simply as names or
            styles to imitate, but as distinct artistic languages that can be
            studied, understood, and reinterpreted.
          </p>
          <p>
            The Masters featured here were selected by the Librarian for their
            connection to the visual world of Saint &amp; Specter and for the
            distinctive approaches to composition, technique, light, color,
            atmosphere, and form found in their work. When a Master is selected,
            those characteristics—not the artist&rsquo;s name—are translated into
            creative direction for the resulting prompt. The aim is to draw from
            the vocabulary of art history while encouraging the creation of
            something new.
          </p>
          <p>
            Saint &amp; Specter does not generate or host the resulting images.
            Visitors receive a custom prompt that they may copy and use with an
            image-generation tool of their choice. Results will vary between
            platforms, and visitors are responsible for following the terms and
            policies of the services they choose to use.
          </p>
          <p>
            The historical artists featured in Old Masters AI are deceased, and
            the historical artworks referenced by the project are in the public
            domain. Their inclusion is intended to encourage engagement with and
            appreciation for the artistic traditions they helped shape.
          </p>
          <p>
            The original graphics, writing, visual-language profiles, prompt
            system, and other Saint &amp; Specter-created elements of the
            experience are distinct from the historical works that inform them.
          </p>
          <p className="text-center italic">
            The past provides the visual language. What you imagine with it is
            something new.
          </p>
        </div>
      </section>
    </main>
  );
}
