import type { Project } from "@/lib/projects";
import { PlayIcon, SparkIcon } from "./icons";

function NlpArt() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f0b9ff] text-ink">
      <div className="artwork-grid opacity-[0.14]" />
      <div className="absolute inset-0 flex flex-col justify-between p-[6%]">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            NLP · binary classification
          </span>
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            47,692 posts
          </span>
        </div>
        <div className="relative">
          <span className="display absolute -left-1 -top-16 text-[9rem] leading-none opacity-20">
            “
          </span>
          <div className="relative space-y-2">
            {[90, 74, 84, 56, 68].map((width, i) => (
              <span
                key={width}
                className="block h-[7px] rounded-full bg-ink/80"
                style={{ width: `${width}%`, opacity: 0.28 + i * 0.12 }}
              />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["religion", "age", "gender", "ethnicity"].map((tag, i) => (
              <span
                key={tag}
                className={`rounded-full border border-ink/20 px-3 py-1 text-[0.6rem] font-semibold ${
                  i === 0 ? "bg-ink text-paper" : "bg-paper/30"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-end justify-between">
            <span className="mono text-[0.58rem] uppercase tracking-[0.16em] opacity-60">
              harmful
            </span>
            <span className="mono text-[2.6rem] leading-none tracking-[-0.04em]">0.88</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink/15">
            <div className="h-full w-[88%] rounded-full bg-ink" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ClinicalArt() {
  const cells = Array.from({ length: 88 });
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#ffb68f] text-ink">
      <div className="artwork-grid opacity-[0.12]" />
      <div className="absolute inset-[6%] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            clinical · screening
          </span>
          <span className="rounded-full border border-ink/20 bg-paper/35 px-2.5 py-1 text-[0.55rem] font-bold">
            IEEE · 1st
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <div>
            <p className="mono text-[3.3rem] leading-none tracking-[-0.06em]">97.22</p>
            <p className="mono mt-1 text-[0.6rem] uppercase tracking-[0.18em] opacity-55">
              test accuracy %
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-ink px-2.5 py-1 text-[0.55rem] font-bold text-paper">
                recall 1.00
              </span>
              <span className="rounded-full border border-ink/20 px-2.5 py-1 text-[0.55rem] font-bold">
                F1 0.976
              </span>
            </div>
          </div>
          <div className="grid w-[46%] grid-cols-8 gap-[4px]">
            {cells.map((_, i) => {
              const on = i % 7 === 0 || i % 13 === 0 || i === 69;
              return (
                <span
                  key={i}
                  className={`aspect-square rounded-[2px] ${
                    on ? "bg-ink/75" : "bg-ink/15"
                  }`}
                />
              );
            })}
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-[0.55rem] font-semibold opacity-55">
            <span>true positive</span>
            <span>62</span>
          </div>
          <div className="h-[3px] rounded-full bg-ink/15">
            <div className="h-full w-[97%] rounded-full bg-ink/80" />
          </div>
          <div className="flex justify-between text-[0.55rem] font-semibold opacity-55">
            <span>false negative</span>
            <span>0</span>
          </div>
          <div className="h-[3px] rounded-full bg-ink/15" />
        </div>
      </div>
    </div>
  );
}

function VoiceArt() {
  const bars = [0.45, 0.72, 1, 0.6, 0.85, 0.5, 0.95, 0.7, 0.4, 0.8, 0.55, 1, 0.68, 0.42];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#a8e6cf] text-ink">
      <div className="artwork-grid opacity-[0.1]" />
      <div className="absolute inset-[6%] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            voice · AI tutor
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-ink/20 px-2.5 py-1 text-[0.55rem] font-bold">
            <SparkIcon className="size-2.5" />
            Live
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-[#a8e6cf]">
            <PlayIcon className="size-5 translate-x-[1px]" />
          </span>
          <p
            className="text-[3.05rem] leading-none"
            style={{ fontFamily: "var(--font-amiri-ar), serif" }}
            dir="rtl"
          >
            سمعلي
          </p>
        </div>
        <div>
          <div className="flex h-16 items-center gap-[4px]" aria-hidden>
            {bars.map((height, i) => (
              <span
                key={i}
                className="wave-bar flex-1 origin-center bg-ink/75"
                style={{
                  height: "100%",
                  transform: `scaleY(${height})`,
                  animationDelay: `${i * 110}ms`,
                }}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-[0.58rem] font-semibold opacity-60">
            <span>Ask out loud</span>
            <span>Whisper → evaluate → explain</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrokerArt() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#ffd166] text-ink">
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0b1411 1.5px, transparent 1.5px), linear-gradient(to bottom, #0b1411 1.5px, transparent 1.5px)",
          backgroundSize: "38px 38px",
        }}
      />
      <div className="absolute inset-[6%]">
        <div className="flex items-center justify-between">
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            proptech · domain LLM
          </span>
          <span className="mono text-[0.55rem] uppercase tracking-[0.2em] opacity-60">
            300k prompts
          </span>
        </div>

        <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] rounded-lg border-2 border-ink bg-paper/85 p-4 shadow-[8px_8px_0_rgba(11,20,17,0.8)]">
          <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-3">
            <div>
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] opacity-50">
                apartment · 2 bedrooms
              </p>
              <p className="mt-1 text-[1.15rem] font-extrabold tracking-[-0.03em]">
                Near the university
              </p>
            </div>
            <span className="rounded-full bg-ink px-2.5 py-1 text-[0.55rem] font-bold text-paper">
              EGP 6.5k
            </span>
          </div>
          <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-3">
            <div className="rounded border border-ink/20 p-2">
              <div className="grid grid-cols-3 grid-rows-2 gap-1">
                <span className="col-span-2 h-7 rounded-[1px] border border-ink/25" />
                <span className="h-7 rounded-[1px] border border-ink/25 bg-ink/10" />
                <span className="col-span-3 h-4 rounded-[1px] border border-ink/25 bg-ink/5" />
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {[80, 65, 92, 50].map((w) => (
                <span
                  key={w}
                  className="block h-[4px] rounded-full bg-ink/55"
                  style={{ width: `${w}%` }}
                />
              ))}
              <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-ink/25 px-2 py-1 text-[0.5rem] font-bold">
                RAG + fine-tune
              </span>
            </div>
          </div>
        </div>

        <span className="absolute -bottom-1 right-0 rotate-[4deg] rounded-md border-2 border-ink bg-[#ffd166] px-2 py-1 text-[0.55rem] font-extrabold uppercase tracking-[0.1em]">
          سمسار
        </span>
      </div>
    </div>
  );
}

export function ProjectArtwork({
  kind,
  className = "",
}: {
  kind: NonNullable<Project["artwork"]>;
  className?: string;
}) {
  return (
    <div className={`relative h-full w-full ${className}`}>
      {kind === "nlp" && <NlpArt />}
      {kind === "clinical" && <ClinicalArt />}
      {kind === "voice" && <VoiceArt />}
      {kind === "broker" && <BrokerArt />}
    </div>
  );
}
