---
title: Welcome
description: Design a custom keyboard from scratch, with a case in FreeCAD, a PCB in KiCad, and firmware in QMK or ZMK, with one numpad as the worked example.
---

# Welcome

So you want to make a custom keyboard. Maybe it's a layout nobody makes, maybe it's a feature none of them have, or maybe you just want to say "I made that". This guide tries to walk you through the principles and theories behind designing one. Not all of them, and not even most of them - it can not teach you 4 years of an electrical engineering degree, or a mechanical one, or an industrial design one - but it assumes you've got some knowledge in these matters. Don't assume you can build a consumer product without some basic foreknowledge and familiarity with these.

But, we'll try.  And we'll walk you through building **a numpad**.

Almost a sure bet you're not wanting to build a numpad. It's here because it's small enough to show in full, and it still has everything a full-size board has. Where the guide shows 21 keys, your board might have 40 or 108 - the principles are the same. Take what's shown here and adapt it to the keyboard you want.

The guide has three parts, and you can start with any of them:

| Part | Tool | What the example shows |
| --- | --- | --- |
| **PCB** | KiCAD | A schematic and a routed printed circuit board (PCB). |
| **Firmware** | VSCode<br>QMK & ZMK | The code that runs the PCB and communicates with the computer. |
| **Case** | FreeCAD | A gasket-mount case, designed for CNC-machined aluminium. |

Everything here is open source: the tools, the guide, and the design files.

!!! Info "Standing on the shoulders of others"
    This guide wouldn't exist without the people who wrote theirs first: [ai03's wiki](https://wiki.ai03.com/), [ruiqimao's keyboard PCB guide](https://github.com/ruiqimao/keyboard-pcb-guide), [ai03's keyboard PCB guide](https://github.com/ai03-2725/ai03-keyboard-pcb-guide) and [ebastler's ZMK design guide](https://github.com/ebastler/zmk-designguide). Read them too. They go deep where this guide stays practical.

<i class="asterism fas">*</i>
