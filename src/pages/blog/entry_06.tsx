/*
 * entry_06.tsx — GENERATED FILE, DO NOT EDIT BY HAND.
 *
 * Source:  entries/entry_06.md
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
  id: "entry_06",
  title: "Ryoku Linux Part 2",
  date: "21-11-2026",
  label: "entry_06.md",
} as const;

function Entry06() {
  return (
    <main className="bg-background flex-auto font-body p-6 sm:p-10 lg:p-14 text-sm leading-relaxed">
      <p>
        <Prompt>
          <span className="text-text">cat</span>{" "}
          <span className="text-secondary">~</span>
          <span className="text-text-muted">/blog/entry_06.md</span>
        </Prompt>
      </p>

      <div className="mt-6 pl-4 border-l-2 border-border max-w-2xl">
        <p className="text-text-muted text-xs mb-2">
          <span className="text-primary">entry_06</span>
          <span className="text-text-muted select-none"> · </span>
          <span className="text-quaternary">21-11-2026</span>
        </p>
        <p className="text-text-muted select-none mb-4">
          ─────────────────────────────
        </p>

        <p className="text-lg sm:text-xl text-text-bright mb-6">
          <span className="text-tertiary select-none"># </span>
          Ryoku Linux Part 2
        </p>

        <div className="text-text space-y-4">
          <p>
            Two days, literally two days into using Linux, I decided to commit
            more. I'm using <span className="text-danger font-bold">Ryoku</span>,
            which is just a kitted-out flavor of{" "}
            <span className="text-primary font-bold">Arch</span> Linux. This is
            just basically a post about what I had to do, following the decision
            to commit.
          </p>

          <p>
            First, as a callback, I only set aside about 80GB for Linux on my
            secondary drive, as a test for dual-booting. I installed Linux and
            set it up: looks, configs, settings, and secure boot. I ended up
            liking the whole workflow and just the feeling of owning and being
            personal with my own machine, so I was immediately willing to make a
            bigger commitment. If I knew, that I would make the switch that
            quickly, I wouldn't have settled for just 80GB.
          </p>

          <p>
            To get that full Linux experience, I had to expand the 80GB partition
            for Linux to the maximum drive capacity of ~500GB. The drive Linux
            was on is called the <span className="text-secondary">D:</span>{" "}
            drive, which used to be my secondary drive, while the main Windows OS
            install was in the <span className="text-tertiary">C:</span> drive.
            The end result I wanted to have was a drive for Windows, stripped,
            cleaned up, WSL2 removed, for things that require Windows; and a
            second drive just for Linux. I also wanted to keep all the Arch Linux
            configs, installs, and secure boot.
          </p>

          <p>
            To start, I had to clean up Windows and the rest of the secondary
            drive, so that I can have a cleaner Windows, and so that I can freely
            expand to the whole secondary drive, while having a bit of leeway on
            the Windows drive just in-case I need the extra space{" "}
            <span className="text-text-muted italic">subtle foreshadowing</span>.
            I backed up my projects and important files, removed WSL2 and
            development-related tools and apps, unused apps, and cleared the
            secondary drive. After this, all that's left to do was to expand the
            Linux partition.{" "}
            <span className="text-text-muted italic">This was very simple and it did not take me a whole day to do.</span>
          </p>

          <p>
            Basically, while the secondary drive,{" "}
            <span className="text-quaternary">D: AYAYA</span>, was clean, when
            inspecting the drive partition layout, it was positioned at the start
            of the drive, and the EFI and Linux (Btrf) partitions are after
            AYAYA. This means that I can't simply extend the Linux partition. I
            have to relocate the EFI Boot and Linux file system partitions to the
            correct location: in the beginning of the disk. Additionally, I had
            to use the flash disk, Ryoku Arch Linux installer terminal, for the
            whole process.{" "}
            <span className="text-text-muted italic">Again, this was very simple and it did not take long to do.</span>
          </p>

          <p>
            I imaged and backed up the Linux EFI Boot partition, the Linux file
            system partition, and the GPT (GUID Partition Table) for the
            reconstruction, and just in case things went south. I ended up using
            the extra space in the Windows drive. Then was to verify the imaging
            using hashing. After the hashes were verified, next was checking
            where each partition sector started and ended, and making a plan to
            reconstruct the files into the proper place and order within the disk
            and partitions.
          </p>

          <p>
            So, once everything was ready and verified, using{" "}
            <code className="bg-surface rounded px-1 text-text-bright">{`sgdisk`}</code>
            , as one GPT operation, we deleted the partitions, recreated the EFI
            system partition at the start of the drive, followed by the Linux
            file system partition. All of this while preserving the original
            unique GUIDs and names. This part is all about the partitions.
          </p>

          <p>
            Then after using{" "}
            <code className="bg-surface rounded px-1 text-text-bright">{`lsblk`}</code>{" "}
            to verify the resulting partitions of the GPT operation, next was
            reconstructing the images onto the new partitions using{" "}
            <code className="bg-surface rounded px-1 text-text-bright">{`dd`}</code>
            , with the image sources at the Windows drive, and the partitions as
            the destination. I then verified the resulting UUIDs using{" "}
            <code className="bg-surface rounded px-1 text-text-bright">{`blkid`}</code>
            . With all of it verified, and all of the partitions being in the
            right position within the disk, next was to expand the Linux file
            system partition with another{" "}
            <code className="bg-surface rounded px-1 text-text-bright">{`sgdisk`}</code>{" "}
            command, and verify.
          </p>

          <p>
            A passing verification later, at this point, the end was near. All
            that's left to do was to mount the swap sub-volume, verify the swap
            file, check the boot configs and entries (Ryoku uses{" "}
            <span className="text-success font-bold">Limine</span>), and test
            secure boot. Luckily, this last part went on smoothly without too
            much reconfiguration, as everything lined up according to the
            original setup.
          </p>

          <p>
            With that, and a few reinstalls and cleanup, I finally had the setup
            that I initially set out to get: one drive for Windows, another for
            Linux, both having their own respective use. And thus, the true
            dual-booting begins.
          </p>

          <p>
            
            <span className="text-text-muted italic">PS. I'm tired boss, but I'm satisfied... o7</span>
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

export default Entry06;
