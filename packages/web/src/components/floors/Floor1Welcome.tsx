import Link from "next/link";
import { TerminalSimulation } from "../TerminalSimulation";
import { noisePattern } from "@/lib/patterns";

export function Floor1Welcome() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl bg-olive-200/60">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch" style={{ overflow: "visible" }}>
          {/* Text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center gap-6 p-10 lg:p-16 relative z-10">
            <div>
              <p className="text-sm font-semibold text-olive-950 mb-2">
                What is Codevator?
              </p>
              <h1 className="font-display text-3xl md:text-4xl text-olive-700 leading-snug tracking-tight text-pretty">
                Your agent works. The silence grows. We fixed that.
              </h1>
              <p className="text-sm/7 text-olive-600">
                One command. Terminal or macOS menubar. The elevator is ready when you are.
              </p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/docs"
                className="inline-flex min-h-11 items-center rounded-full bg-olive-950 px-4 text-sm font-medium text-white hover:bg-olive-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-950"
              >
                Codevator installation guide
              </Link>
              <a
                href="https://github.com/educlopez/codevator"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-olive-950 hover:text-olive-700 transition-colors"
              >
                View on GitHub
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Terminal demo with wallpaper background */}
          <div className="w-full lg:w-1/2 relative overflow-visible">
            {/* Olive gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#9ca88f] to-[#596352] lg:rounded-l-3xl" />
            {/* Noise texture overlay */}
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{ backgroundPosition: "center", backgroundImage: noisePattern }}
            />
            {/* Terminal */}
            <div className="relative z-10 p-6 lg:p-10 flex items-center h-full overflow-visible">
              <div className="lg:translate-x-12 w-full">
                <TerminalSimulation />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
