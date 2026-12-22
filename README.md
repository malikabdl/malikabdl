<!--
  Keep the wide night header as the first dark source. When a visitor picks the Dark theme on GitHub,
  its script forces the first dark source on and ignores the width and motion conditions.
-->
<p>
  <picture>
    <source media="(prefers-color-scheme: dark) and (min-width: 641px) and (prefers-reduced-motion: no-preference)" srcset="assets/header-night.webp">
    <source media="(prefers-color-scheme: dark) and (max-width: 640px)" srcset="assets/header-night-mobile.webp">
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-night-still.webp">
    <source media="(max-width: 640px)" srcset="assets/header-day-mobile.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/header-day-still.webp">
    <img src="assets/header-day.webp" width="100%" alt="Malik Abdul Aziz. SAP by day. Open source by night.">
  </picture>
</p>

I'm an SAP techno-functional consultant in Jakarta, working with FICO, FM and SD since 2017. I write ABAP, help move companies to S/4HANA, and connect SAP to the systems around it.

After hours I build open source software for cars, desktops and TVs.

**[Website](https://malikverse.my.id)** · **[CV](https://profile.malikverse.my.id)** · **[LinkedIn](https://www.linkedin.com/in/malikbdlz/)** · [Bahasa Indonesia](README.id.md)

## Lajur

<a href="https://github.com/malikabdl/Lajur">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/lajur-night.webp">
    <img src="assets/lajur-day.webp" width="100%" alt="Lajur on a car's head unit: a map on the left, and a 3D view of the car in its lane with the traffic around it">
  </picture>
</a>

<sub>Preview render at the head unit's 2000×1200 resolution, not a photo of the device.</sub>

[Lajur](https://github.com/malikabdl/Lajur) ("lane" in Indonesian) turns an Android head unit and its dashcam into a 3D driver assistant. It detects the traffic ahead, warns about collisions and lane drift, and navigates on Indonesian road data. Detection runs on the head unit's own 32-bit chip, so camera frames never leave the car.

[![Latest release](https://img.shields.io/github/v/release/malikabdl/Lajur?style=flat-square&label=release&labelColor=17394C&color=D95D39)](https://github.com/malikabdl/Lajur/releases/latest)
[![GitHub stars](https://img.shields.io/github/stars/malikabdl/Lajur?style=flat-square&label=stars&labelColor=17394C&color=D95D39)](https://github.com/malikabdl/Lajur)
[![License](https://img.shields.io/github/license/malikabdl/Lajur?style=flat-square&label=license&labelColor=17394C&color=D95D39)](https://github.com/malikabdl/Lajur/blob/main/LICENSE)

[See how it works](https://malikabdl.github.io/Lajur/) · [Download the latest release](https://github.com/malikabdl/Lajur/releases/latest)

## Contributions to other projects

| Project | What I added |
|---|---|
| **[cleanyourtv](https://github.com/Gathin23/cleanyourtv)**<br>Debloats Android and Google TVs<br>[![GitHub stars](https://img.shields.io/github/stars/Gathin23/cleanyourtv?style=flat-square&label=stars&labelColor=17394C&color=D95D39)](https://github.com/Gathin23/cleanyourtv) | [Prayer time reminders](https://github.com/Gathin23/cleanyourtv/pull/2041) that appear as a small card over whatever is playing, tested on a real TV |
| **[Notchy](https://github.com/RamantyaDS/Notchy)**<br>A Dynamic Island for Windows | [Eight merged pull requests](https://github.com/RamantyaDS/Notchy/pulls?q=is%3Apr+is%3Amerged+author%3Amalikabdl), including a [lock-free mouse hook](https://github.com/RamantyaDS/Notchy/pull/1), [multi-monitor support](https://github.com/RamantyaDS/Notchy/pull/3), [offline prayer times](https://github.com/RamantyaDS/Notchy/pull/6) and [status for AI coding agents](https://github.com/RamantyaDS/Notchy/pull/7) |

## Client work

[MalikVerse Digital](https://malikverse.my.id) is where I take on projects: SAP and ABAP, websites, mobile apps, and private AI that runs on your own servers.

You can try the demos before getting in touch: [SAP integration console](https://malikverse.my.id/demos/sap), [admin dashboard](https://malikverse.my.id/demos/dashboard), [court booking site](https://malikverse.my.id/demos/website) and [personal finance app](https://malikverse.my.id/demos/mobile).

**[Start a consultation](https://malikverse.my.id/#kontak)**

## Tools I use

| Area | Tools |
|---|---|
| **SAP** | ABAP, BAPI/RFC, IDoc, SmartForms, Adobe Forms, S/4HANA FICO, FM and SD |
| **Android** | Kotlin, Jetpack Compose, OpenGL ES, TensorFlow Lite |
| **Web** | TypeScript, React, Next.js, three.js, Supabase |
| **Desktop** | Rust, Tauri, Svelte |
