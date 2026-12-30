---
title: Three Domains
author: silvinor
description: A keyboard needs three skills (electronics, industrial design and software), and a realistic view of time, money and quality before one orders a prototype.
---

# 3 domains, and many more elephants

A keyboard that is ready for a prototype needs three different engineering skills:

1. Electronics engineering
2. Industrial design (Mechanical Engineering)
3. Software development (specifically, *embedded systems*)

Few people are experts in all three, and that is normal. Many companies will hire in these three skills as separate means to the outcome of creating a viable, producible, and sellable keyboard. But a designer must know enough of each domain to see where it sets a limit on the other two. This page describes each domain and shows where they meet. Then it gives some honest truths about what a first design costs in time, money and effort.

## Electronics engineering

This domain is the printed circuit board (PCB). The designer draws a schematic and chooses a microcontroller (MCU, the small computer on the board). Then the designer places the switch footprints and routes the copper tracks between them. The designer also designs the USB connector circuit and the electrostatic discharge (ESD) protection. A wireless board adds the battery, the charger and the antenna.

In this guide, this work happens in KiCad, in the [PCB](../1-pcb/01-get-started.md) section.

## Industrial design

This domain is the physical product: the case, the plate, the mounting system, the weight and the feet. It is part mechanical engineering and part art. The case must hold each part at the correct position, survive daily use, and be possible to machine. It must also look good on a desk. For this, a case designer must know the materials, the finishes (for example, anodizing on aluminum) and the limits of the manufacturing method.

In this guide, this work happens in FreeCAD, in the [Case](../2-case/01-get-started.md) section.

## Software development

This domain is the firmware: the code on the MCU that scans the switches and sends key presses to the computer. Specifically embedded systems development. *(This means writing ultra lean code and understanding low level MCU interfacing, not "why not build this with C++?", or worse "can this be done in Rust"!)* Most custom boards use QMK (for wired boards) or ZMK (for wireless boards). Code is rarely written from scratch - most will use the frameworks forementioned. The software developer usually writes a definition of the board: its pins, its switch matrix, its layout and its keymap. But they should also be able to read code and use the build tools, and in some cases write additional code for special cases like OLED displays, custom matrices etc. They are also instrumental in debugging - for example when a key does not respond, the developer must be able to find the fault (and thus will also need at least rudimental understanding of electronics).

In this guide, this work happens in VS Code, in the [Firmware](../3-firmware/01-get-started.md) section.

## Where the domains meet

The three domains share data, so a change in one domain often forces a change in another:

- The PCB and the case share dimensions: the switch positions, the USB connector position and height, the mounting holes, and the board outline. If a switch moves on the PCB, the plate and the case must move with it. If the case gaps are too narrow then certain components can't be used - these domains drive decisions in one another.
- The PCB and the firmware share the pin map. The firmware must know which MCU pin connects to which row and which column. If the designer swaps two tracks on the PCB to make the routing easier, the firmware must change too. If the designer uses an IO pin that does not support PWM on an LED, then the software engineer cannot build it dimming features - the two domains are dependant on each other.
- Wireless design adds a whole new paradigm of complexity to all three. PCBs need to account for antenna positions, and the case must not create inadvertent Faraday cages blocking the signal, and the firmware needs to understand the one cannot keep the MCU running at full kilter and expect the battery to survive more than a few minutes.

Fair enough, these are often complex considerations - and not everyone can get them right from the onset. Even large commercial companies with many resources available to them can *(and do)*  get things wrong.

An this brings us to the first of the elephants in the room: Plan for things to go wrong - because they will.

## The cost of mistakes

The cost of mistakes vary by domain:

| Domain | To correct a mistake | Typical time and capital cost |
| --- | --- | --- |
| Firmware | *In code:* Change the code and flash the MCU again <br> *In integration:* see PCB | Minutes, and nothing |
| PCB | CAD rework + Order new boards (and new parts, for factory assembly) | One to three weeks, and tens of dollars   |
| Case | CAD rework + Order a new prototype | A month or more, and hundreds of dollars |

## Some honest truths

We've been using elephants in the plural - so here are the other ones:

### Firmware

`[[TODO: The whole firmware section]]`

```md
**Some Ideas**

- Poll rate is not scan rate!
- 1Mhz vs. 8MHz
- Interfacing with the host. Map-per-app fallacy.
- Clocks & RTC's
- Via, Vial and XAP --&-- ZMK Studio
- "Vibe code" flood
```

### PCB design

`[[TODO: The whole PCB section]]`

```md
**Some Ideas**

- Your first design will fail
     - Start with prototyping boards - WeAct etc.
     - Design new features with with one key
- Advanced electronics is not easy ... Wireless, HE, TMR, EC
- EMC & ESD is not to be ignored
- LED's draw more power than you think
- **Always** include a debug header
- **Always** include test points
```

### Case design

#### <i class="fas">1.</i> Your first design will fail

`[[TODO: Reword]]`

<!--
On a first try, nobody knows every feature of the CAD program, every limit of the manufacturing method, and every keyboard design trick. The first draft is practice. It does not go to a factory.

Most experienced designers made tens of drafts, sometimes hundreds, over many months before they ordered their first case. Even then, their first keyboard had faults that they corrected over more prototypes. Only after that was the design good enough to sell.

When a file arrives at a factory, an engineer must make sure that the factory can make it. If it cannot, the engineer repairs it and sends it back to the designer for review. If the design does not suit manufacture (DFM, design for manufacturability), this takes a very long time. Customers trust the designer with their money. Each order also moves many people at the factory, and a cancelled order does not give their time back. One must design like one means it.

The same is true for a PCB. A first PCB often has a reversed footprint, a wrong pin or a missing part. The design rule check (DRC) in KiCad finds some of these faults. A 1:1 paper print of the PCB, with real switches on it, finds more before the order.
-->

#### <i class="fas">2.</i> Your subsequent designs will have quality issues

`[[TODO: Reword]]`

<!-- 
Even the most expensive production boards have faults. Buyers do not see them because the maker does not show them. A B-stock rate (units with small cosmetic faults) of 10% or more is normal. Makers plan for it, and order more units than they need. They sell the faulty units at a lower price as B-stock, or they scrap them.

Each case also goes through many human hands, and people make mistakes. Nobody can expect a flawless case. Some factories now refuse keyboard orders because new designers expected perfect quality, which caused repeated remanufacturing and chargebacks. A realistic designer agrees on the quality limits with the factory before the order.
-->

#### <i class="fas">3.</i> The prototyping conundrum

`[[TODO: Reword]]`

<!--
"I do not want to sell it. I will make just the one for myself." This plan is reasonable for the designer, but not for the factory. A CNC factory loses money on a single case. When a factory accepts a prototype, it expects a production run of 50 to 100 units after it.

A one-off order also takes machine time and engineer time away from larger orders. If the engineers must correct a design that the factory cannot make, the loss is larger. If the factory prepares an anodizing dye bath for a single keyboard and then discards it, the result is waste and an environmental cost. Some factories now refuse all keyboard orders because of this, and that closes those factories to every designer.

A designer who orders a prototype from a factory must plan to follow it with a production run. For a single case for personal use, one can 3D print it, or use a 3D print service.

PCB factories are different. Their prototype services are made for small orders, and an order of five boards is normal.
-->

#### <i class="fas">4.</i> It will cost a lot more than you think

`[[TODO: Reword]]`

<!--
By ai03's estimate, a typical machined case prototype costs about 500 USD. A complex design costs more. A designer often pays for several prototypes before the design is correct, so the prototype cost alone can reach thousands of dollars. Each prototype also needs parts to test it: switches, keycaps, stabilizers, PCBs and MCUs.

Manufacturing is now easy to get, and that is good for all of us. But it has a minimum cost. One must be financially stable first, and make cases after.
-->

#### <i class="fas">5.</i> It will take more time than you think

`[[TODO: Reword]]`

<!--
Before one designs a keyboard, one must learn which keyboards exist, how they changed over time, and which features make a keyboard good. This takes many months as an active member of the keyboard community.

A designer must also learn material properties, finishes, manufacturing limits, production requirements, logistics, and how to use the CAD program correctly. Then the designer must apply this knowledge to practice drafts. This also takes months.

Each prototype goes through many machines, factories and people. A prototype that takes more than a month is normal.

ai03 spent two years as a community member and one year of design, starting with PCBs, before showing a first case to the public. It took one more year to make competitive designs. Another designer can need a similar time. But time alone does not make a good designer. Refer to point 6.
-->

#### <i class="fas">6.</i> Designing is perpetual decisions and accepting their sacrifices

`[[TODO: Reword]]`

<!--
Unless a component sets a dimension, no dimension has a single correct answer. The answer depends on the design, its goals and its factory.

The same is true for each feature. No single weight, gasket, screw position or mounting design works for all keyboards. The designer must decide how each one works in the design.

Factories and CNC machines are not all the same. The designer must ask the factory for its tolerances and limits, and design every part to them.

At some point, one must ask questions, test, research and try ideas to find the necessary dimensions. This guide gives the dimensions for a single numpad. Their purpose is to show why each dimension has its value. They are not values to copy into a different design without that reason.
-->

#### <i class="fas">7.</i> Not everyone is a designer / not all designs will be liked

`[[TODO: Reword]]`

<!--
A case design balances engineering and art. It must fit the parts, suit the factory, be easy to assemble, and look good. This needs many skills, and not everyone has all of them, by nature or by training.

One skill comes up on almost every first case. The designer must read a datasheet, understand its dimensions, and apply them to the design. The dimensions of the keyswitches and the USB connector are fixed, and the design must fit them. The PCB needs the same skill for every footprint and every MCU pin.
-->

#### <i class="fas">8.</i> Designing is a learned skill

`[[TODO: Reword]]`

<!--
Most of the requirements above are knowledge or skill, and both can be learned. With enough determination, one can learn every skill that case design needs. Experienced designers continue to learn from tests and discussions.

If one does not like to learn, case design is not a good fit. And as point 4 says, learning takes time.
-->

## The hype train is a gambling venue

`[[TODO: Speak about hype]]`

```md
Basic idea: hype is a marketing gimmick, what it sells is "different", not "works".
Not a discouragement - more a limitations + costs discussion. (more RMA, more sofware work, etc.)

**Some Ideas**

- Exotic assembly: Ball catch, magnetic, etc.
- "AI"
- "Keymap-per-app"
- 8Khz
- Tri-mode
- ... more???
```


## More to consider

### Parts before design

A datasheet is a start, but real parts vary from the drawing. A careful designer buys the switches, stabilizers, keycaps and USB connector before the design starts. Calipers give their real dimensions, and a cheap 3D print tests the fit before anyone orders metal.

### Selling the board

A product for sale adds work outside the three domains:

- Certification. Many countries require tests for electronic products, for example FCC in the United States and CE in the European Union. A wireless board has stricter rules. A pre-certified radio module (a module that its maker already tested) makes this easier, but it does not remove all tests.
- USB identifiers. Each USB device reports a vendor ID (VID) and a product ID (PID). A product must not copy the IDs of another product. Open-source hardware projects can request a free PID from [pid.codes](https://pid.codes).
- Licenses. QMK uses the GPL-2.0-or-later license. A seller who ships a board with QMK firmware must make the firmware source code available. ZMK uses the MIT license. The licenses of footprints, 3D models and designs from others also apply.
- Logistics. Packaging, shipping, import duties and customer support all take time and money.

<i class="asterism fas">*</i>
