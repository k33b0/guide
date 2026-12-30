---
title: Tools
author: silvinor
---

# Tools & versions

Screenshots and steps were made with the versions below. Newer versions usually work, but menus move around. If something doesn't match, check this table first.

## Software

| Tool | Version | Used for | Part |
| --- | --- | --- | --- |
| [FreeCAD](https://www.freecad.org/) | 26.3 | Case and plate design | Case |
| [KiCad](https://www.kicad.org/) | 10.0 | Schematic and PCB | PCB |
| [Keyboard Layout Editor](https://www.keyboard-layout-editor.com/) | Online | Key layout editor | Case, PCB |
| [ai03 Plate Generator](https://kbplate.ai03.com)<br>or<br>[Swill Plate & Case Builder](http://builder.swillkb.com)[^1] | Online | Used for generating plate cutout files | Case |
| [VSCode](https://code.visualstudio.com)<br>or<br>[VSCodium](https://vscodium.com) | Latest[^2] | Used for editing firmware source code | Firmware |
| [QMK](https://qmk.fm) | Latest[^2] | Firmware source for keyboards | Firmware |
| [ZMK](https://zmk.dev) | Latest[^2] | Wireless firmware | Firmware |

<!--
| [QMK Firmware](https://qmk.fm/) and the QMK CLI | latest | Building and flashing QMK | Firmware |
| [QMK MSYS](https://msys.qmk.fm/) | latest | The QMK build environment on Windows | Firmware |
| [Via](https://usevia.app/) | web | Changing keymaps without rebuilding | Firmware |
| [Vial](https://get.vial.today/) | latest | Changing keymaps without rebuilding (open source) | Firmware |

| [Git](https://git-scm.com/) and a GitHub account | any | Downloading checkpoints, and building ZMK with GitHub Actions | All |
| A text editor | any | Editing keymaps and config files | Firmware |
| A slicer | any | *Optional:* 3D-printing a test case | Case |
-->

!!! Info "Why these tools?"
    Every tool here is free and open source. For this guide we've specifically not used commercial with "lite" or hobby editions, or for that matter tools that require online accounts to work. The tools we've selected have no feature cut-off, board-size limit, layer limit or trial period waiting for you halfway through a design. They run on Windows, macOS and Linux, and nothing in this guide needs a licence or a subscription.

## Hardware

This is were this guide needs to call <b class="text-danger">out of scope</b>.
What tools you will need really depends on how much you need to get into the making process. Maybe you opt to manufacture everything (the PCB, the PSC parts assembly, the case CNC / Printing, the case anodization / painting) from a vendor, or you want to invest in a printer/etcher/CNC-machine/etc. and do it all in-house, and any mix of in-between!

What is probably recommended is the tools any custom keyboard owner should own.
This includes a switch puller, a keycap puller, a set of precision screwdrivers (small size torx, hex, etc.)

If you're doing PCB work then you'll most likely need a good multimeter.

!!! Danger
    Any electrical work is life-threateningly dangerous for the uninformed.
    This guide assume you have at least a basic knowledge of what voltages are involved in a circuit. If not, please **<i class="fa-regular fa-hand"></i> STOP** and come back to it when you know more.

<i class="asterism fas">*</i>

[^1]: Older tool - and hosted on an unsecured website. Not recommended for use.
[^2]: These tools update frequently and automatically. The screenshots were taken around December 2026.
