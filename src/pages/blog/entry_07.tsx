/*
 * entry_07.tsx — GENERATED FILE, DO NOT EDIT BY HAND.
 *
 * Source:  entries/entry_07.md
 * Command: make -C blog gen
 * Parser:  blog/blog-parser.c
 *
 * Edit the markdown and re-run `make -C blog gen`. Hand edits here
 * are overwritten. `make -C blog check` verifies this file is up to
 * date.
 */

import Prompt from "../../components/Prompt";
import { Link } from "react-router-dom";

export const meta = {
  id: "entry_07",
  title: "Gaming on Linux",
  date: "29-11-2026",
  label: "entry_07.md",
} as const;

function Entry07() {
  return (
    <main className="bg-background flex-auto font-body p-6 sm:p-10 lg:p-14 text-sm leading-relaxed">
      <p>
        <Prompt>
          <span className="text-text">cat</span>{" "}
          <span className="text-secondary">~</span>
          <span className="text-text-muted">/blog/entry_07.md</span>
        </Prompt>
      </p>

      <div className="mt-6 pl-4 border-l-2 border-border max-w-2xl">
        <p className="text-text-muted text-xs mb-2">
          <span className="text-primary">entry_07</span>
          <span className="text-text-muted select-none"> · </span>
          <span className="text-quaternary">29-11-2026</span>
        </p>
        <p className="text-text-muted select-none mb-4">
          ─────────────────────────────
        </p>

        <p className="text-lg sm:text-xl text-text-bright mb-6">
          <span className="text-tertiary select-none"># </span>
          Gaming on Linux
        </p>

        <div className="text-text space-y-4">
          <p>
            I've been using Linux for almost a month now. So far, it's been quite
            smooth and straightforward,,, if it does not involve{" "}
            <span className="text-primary font-bold">gaming</span>.
          </p>

          <p>
            Browsing, dev work, audio editing, configs, terminals, every day use,
            have posed no problem whatsoever. This goes to show how far Linux has
            gone. Things are usually smooth.
          </p>

          <p>
            But there is one area in which Ryoku Arch Linux, in my experience,
            has been not so friendly. If any other regular person were to fall
            into such an experience, they may just run back to Windows. But I
            have, <span className="text-text-muted italic">obsessive</span>{" "}
            tendencies, though may be selective, which allow me to sit and
            wrestle with the situation at hand, for hours on end. With LLMs,
            debugging, researching, and brainstorming are much more streamlined.
            This makes it even harder to give up.
          </p>

          <p>
            Gaming on Linux, has historically been a bit, under-polished. Though
            recently, with <span className="text-secondary">wine</span> and{" "}
            <span className="text-tertiary">proton</span>, and papa{" "}
            <span className="text-success font-bold">Gaben's</span>{" "}
            <span className="text-quaternary">SteamOS</span>, and the hard work
            of Linux and game developers, things have been doing quite well.
          </p>

          <p>
            However, there may be a niche that has not been optimized well
            enough, which is hybrid GPU notebooks. This means laptops and
            notebooks that usually have an{" "}
            <span className="text-text-muted italic">(integrated GPU)</span> iGPU
            and a <span className="text-text-muted italic">(discrete GPU)</span>{" "}
            dGPU. My machine, which is an{" "}
            <span className="font-bold text-text-bright">ASUS TUF F15 2021</span>{" "}
            model, has an Intel Tiger Lake iGPU, and a GeForce RTX 3050 Ti Laptop
            dGPU. What this means is that in the default recommended
            configuration, the profile for the GPU is usually{" "}
            <span className="text-text-muted italic">hybrid</span>: the iGPU for
            desktop rendering and light video decode, and the dGPU for more
            demanding workloads.
          </p>

          <p>
            While that configuration is definitely better for power, thermals,
            and overall efficiency, with gaming, it does not play nice. When I
            run a game, it always picks the iGPU. This means that every game that
            I want to play runs at 30-50 FPS unless I specifically dictate, using
            parameters or commands, that on launch, it uses the dGPU. There are
            Linux environment variables used in hybrid GPU systems, like Nvidia
            Optimus, to force the game to render on the dGPU.
          </p>

          <p>
            But, with <span className="text-danger font-bold">hyprland</span>,{" "}
            <span className="text-text-muted italic">(Wayland)</span>, things
            start to behave weirdly. Games launch without display, games launch
            with a black or white display, games don't take third party inputs
            properly (looking at you{" "}
            <span className="text-primary font-bold">osulazer</span>),
            performance drops, gamescope not working, the bunch...
          </p>

          <p>
            
            <span className="text-text-muted italic">I understand that these may just be a me thing.</span>
          </p>

          <p>
            Even though these problems kept on coming, all the games that I
            wanted to play in Linux, with a bit of debugging, tinkering around
            with Hyprland configurations, launch commands, compatibility flags,
            Proton magic, and a bit of grit, I managed to get them to run, and
            even run well.
          </p>

          <p>
            Yes, it's not easy, and it's definitely still rough, but what we can
            take away from this is that it is possible. It may not be long until
            gaming in Linux will be gaming.
          </p>

          <p>
            
            <span className="text-text-muted italic">PS. ah, the things we do for gaming... o7</span>
          </p>
        </div>

        <p className="text-text-muted select-none mt-6">
          ─────────────────────────────
        </p>

        <Link
          to="/blog"
          className="text-tertiary hover:text-primary transition-colors mt-2 inline-block"
        >
          <span className="select-none">&lt;- </span>
          <span className="text-text-muted">cd</span> ..
        </Link>
      </div>

      <p className="pt-8">
        <Prompt>
          <span className="inline-block w-3 h-5 bg-text align-middle animate-pulse" />
        </Prompt>
      </p>
    </main>
  );
}

export default Entry07;
