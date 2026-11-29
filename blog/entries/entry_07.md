<!-- entry_07 -->
29-11-2026

# TITLE: Gaming on Linux

I've been using Linux for almost a month now. So far, it's been quite smooth and straightforward,,, if it does not involve [gaming]{.primary}.

Browsing, dev work, audio editing, configs, terminals, every day use, have posed no problem whatsoever. This goes to show how far Linux has gone. Things are usually smooth.

But there is one area in which Ryoku Arch Linux, in my experience, has been not so friendly. If any other regular person were to fall into such an experience, they may just run back to Windows. But I have, *obsessive* tendencies, though may be selective, which allow me to sit and wrestle with the situation at hand, for hours on end. With LLMs, debugging, researching, and brainstorming are much more streamlined. This makes it even harder to give up.

Gaming on Linux, has historically been a bit, under-polished. Though recently, with [wine]{.secondary} and [proton]{.tertiary}, and papa [Gaben's]{.success} [SteamOS]{.quaternary}, and the hard work of Linux and game developers, things have been doing quite well.

However, there may be a niche that has not been optimized well enough, which is hybrid GPU notebooks. This means laptops and notebooks that usually have an *(integrated GPU)* iGPU and a *(discrete GPU)* dGPU. My machine, which is an **ASUS TUF F15 2021** model, has an Intel Tiger Lake iGPU, and a GeForce RTX 3050 Ti Laptop dGPU. What this means is that in the default recommended configuration, the profile for the GPU is usually *hybrid*: the iGPU for desktop rendering and light video decode, and the dGPU for more demanding workloads.

While that configuration is definitely better for power, thermals, and overall efficiency, with gaming, it does not play nice. When I run a game, it always picks the iGPU. This means that every game that I want to play runs at 30-50 FPS unless I specifically dictate, using parameters or commands, that on launch, it uses the dGPU. There are Linux environment variables used in hybrid GPU systems, like Nvidia Optimus, to force the game to render on the dGPU.

But, with [hyprland]{.danger}, *(Wayland)*, things start to behave weirdly. Games launch without display, games launch with a black or white display, games don't take third party inputs properly (looking at you [osulazer]{.primary}), performance drops, gamescope not working, the bunch...

*I understand that these may just be a me thing.*

Even though these problems kept on coming, all the games that I wanted to play in Linux, with a bit of debugging, tinkering around with Hyprland configurations, launch commands, compatibility flags, Proton magic, and a bit of grit, I managed to get them to run, and even run well.

Yes, it's not easy, and it's definitely still rough, but what we can take away from this is that it is possible. It may not be long until gaming in Linux will be gaming.

*PS. ah, the things we do for gaming... o7*
