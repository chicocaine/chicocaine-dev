<!-- entry_06 -->
21-11-2026

# TITLE: Ryoku Linux Part 2


Two days, literally two days into using Linux, I decided to commit more. I'm using [Ryoku]{.danger}, which is just a kitted-out flavor of [Arch]{.primary} Linux. This is just basically a post about what I had to do, following the decision to commit.

First, as a callback, I only set aside about 80GB for Linux on my secondary drive, as a test for dual-booting. I installed Linux and set it up: looks, configs, settings, and secure boot. I ended up liking the whole workflow and just the feeling of owning and being personal with my own machine, so I was immediately willing to make a bigger commitment. If I knew, that I would make the switch that quickly, I wouldn't have settled for just 80GB.

To get that full Linux experience, I had to expand the 80GB partition for Linux to the maximum drive capacity of ~500GB. The drive Linux was on is called the [D:]{.secondary} drive, which used to be my secondary drive, while the main Windows OS install was in the [C:]{.tertiary} drive. The end result I wanted to have was a drive for Windows, stripped, cleaned up, WSL2 removed, for things that require Windows; and a second drive just for Linux. I also wanted to keep all the Arch Linux configs, installs, and secure boot.

To start, I had to clean up Windows and the rest of the secondary drive, so that I can have a cleaner Windows, and so that I can freely expand to the whole secondary drive, while having a bit of leeway on the Windows drive just in-case I need the extra space *subtle foreshadowing*. I backed up my projects and important files, removed WSL2 and development-related tools and apps, unused apps, and cleared the secondary drive. After this, all that's left to do was to expand the Linux partition. *This was very simple and it did not take me a whole day to do.*

Basically, while the secondary drive, [D: AYAYA]{.quaternary}, was clean, when inspecting the drive partition layout, it was positioned at the start of the drive, and the EFI and Linux (Btrf) partitions are after AYAYA. This means that I can't simply extend the Linux partition. I have to relocate the EFI Boot and Linux file system partitions to the correct location: in the beginning of the disk. Additionally, I had to use the flash disk, Ryoku Arch Linux installer terminal, for the whole process. *Again, this was very simple and it did not take long to do.*

I imaged and backed up the Linux EFI Boot partition, the Linux file system partition, and the GPT (GUID Partition Table) for the reconstruction, and just in case things went south. I ended up using the extra space in the Windows drive. Then was to verify the imaging using hashing. After the hashes were verified, next was checking where each partition sector started and ended, and making a plan to reconstruct the files into the proper place and order within the disk and partitions.

So, once everything was ready and verified, using `sgdisk`, as one GPT operation, we deleted the partitions, recreated the EFI system partition at the start of the drive, followed by the Linux file system partition. All of this while preserving the original unique GUIDs and names. This part is all about the partitions.

Then after using `lsblk` to verify the resulting partitions of the GPT operation, next was reconstructing the images onto the new partitions using `dd`, with the image sources at the Windows drive, and the partitions as the destination. I then verified the resulting UUIDs using `blkid`. With all of it verified, and all of the partitions being in the right position within the disk, next was to expand the Linux file system partition with another `sgdisk` command, and verify.

A passing verification later, at this point, the end was near. All that's left to do was to mount the swap sub-volume, verify the swap file, check the boot configs and entries (Ryoku uses [Limine]{.success}), and test secure boot. Luckily, this last part went on smoothly without too much reconfiguration, as everything lined up according to the original setup.

With that, and a few reinstalls and cleanup, I finally had the setup that I initially set out to get: one drive for Windows, another for Linux, both having their own respective use. And thus, the true dual-booting begins.

*PS. I'm tired boss, but I'm satisfied... o7*
