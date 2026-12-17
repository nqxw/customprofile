# CustomProfile+

The CustomProfile+ plugin (Endcord Mobile's CustomProfile with extras: an APP tag, a picture badge and more), from [Endcord Mobile](https://github.com/Endcord/endcord-mobile), packaged to install on its own.
Needs Sycord, or another client with the same `window.bunny` plugin interface. English only.
Not yet tested on a phone.

## Install

1. Put these files at the top of a public GitHub repository (branch `main`).
2. In the app, add a plugin with this address (keep the final slash):
   `https://raw.githubusercontent.com/<you>/<repository>/main/`
3. In Sycord, turn off the built-in CustomProfile first so the two don't clash.

Shared profiles are posted to a channel in Endcord's Discord server, so you have to join it to share or see them.
Only people running this or a compatible plugin see them. Client mods are against Discord's Terms of Service.

## Build

`npm install && npm run build`

## License

GPL-3.0-or-later. Original code © 2026 rootpoi and contributors. Modified December 2026: repackaged as a standalone plugin.


## Badge order

In the editor, under the badge picker, "Badge order" lists the badges you picked in the order they are drawn. The arrows move a badge earlier or later, and the double arrow sends it to the start. "Back to the usual order" clears it. People using CustomProfile+ or Sycord see your order; Discord's own "Customize your badges" panel still reorders on top of it.
