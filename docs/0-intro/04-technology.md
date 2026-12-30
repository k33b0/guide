---
title: Technology
author: silvinor
style: >-
  #main-content ul { margin-bottom: 1rem !important; }
  #main-content ul ul ul { margin-bottom: 0 !important; }
  #main-content .icon { width: 64px; height: 64px; }
  #main-content .mount-image { width: 583px; height: 223px; }
---

# Technology Decisions

Before you even start designing a board some key decisions need to be made. These will include:

- Wired or wireless connection to the PC

- What switches you intend to use

    The switch **size** you intend to use:

    - "MX" / Standard size
    - Low-profile

    The switch **technology** your PCB and switch selection you will build on:

    - Digital "MX" / "Mechanical" / standard switches
    - Analog magnetic switches (hall effect [HE] or tunnelling magnetoresistance [TMR])
    - Analog electro capacitance (EC) switches

- What mounting system you intend to use. There are many choices, and in some cases your design can support more than one option.

    - [Integrated plate](#integrated-plate)
    - [Tray mount](#tray-mount)
    - [Sandwich](#sandwich-mount)
    - [Top mount](#top-mount)
    - [Bottom mount](#bottom-mount)
    - Buffer-style *(or "isolation"-style)* mount
        - [Gasket mount](#gasket-mount)
        - ["Sock" mount](#sock-mount) (rubber sleeve-type)
        - [Tadpole mount](#tadpole-mount)
        - [Split O-ring mount](#split-o-ring-mount)
        - *Other types*
    - ["Gummy" O-ring](#gummy-o-ring-mount) / "friction fit" mounting

## Wired or wireless

We will discuss specific technology considerations of wired vs. wireless in the [PCB](../1-pcb/01-get-started.md) section. However, this decision can greatly affect how the case is built. You will need to account for the case materials and the antenna location in your design.

A wireless board adds a battery, a power switch, and an antenna (position), and each one affects the case. The battery needs space and a safe place to sit, and the power switch must be easy to reach from outside. The antenna needs a clear path for the radio signal. Metal blocks radio signals, so an aluminum case or a brass weight near the antenna can cut the range or drop the connection. If your case is metal, you must plan an opening or a plastic window near the antenna. Both types still need a USB port and a cable exit, because a wireless board charges its battery through that port.

To be fair, discussions about wireless transmission and topics like signal propagation are considered **out of scope**{: .text-danger} for this guide. But we can certainly warn that many wireless projects failed because these considerations were not accounted for.

## Switches

### <i class="fas">1.</i> Standard ("MX") size

![](../assets/img/0/4/sw-mx.png){: .icon .float-start .me-1} Standard "MX" switches use the same form factor as the Cherry MX switch. Cherry released the MX switch in the 1980s. After the patents expired, other manufacturers started to make compatible switches. Today, MX is the most common switch form factor in custom keyboards.

MX is a standard. All MX switches fit a 14 mm square plate cutout and use the same PCB footprint (the hole pattern on the board). The stem has a cross shape, and almost all aftermarket keycaps fit it. The standard distance between key centers is 19.05 mm, which the community calls "1u". Because of this shared standard, you get the widest choice of switches, keycaps, plates and hot-swap sockets (sockets that let you change switches without solder).

MX switches come in two pin types. A 3-pin switch (also called plate-mount) has a center post and two metal pins. A 5-pin switch (also called PCB-mount) adds two plastic pegs that hold the switch straight without a plate. If your PCB has holes for the pegs, it accepts both types.

### <i class="fas">2.</i> Low-profile

![](../assets/img/0/4/sw-lp.png){: .icon .float-start .me-1} **Low-profile switches are a category of switches rather than a single mechanical standard**. Unlike conventional MX-style switches, low-profile switches come in several distinct form factors, with different PCB footprints, mounting arrangements, stem geometries and keycap compatibility.

In comparison with standard "MX" sized switches, low-profile switches require compromises in either PCB or keycap compatibility. Sizes and compatibility vary by switch manufacturer and switch family. These include:

| Manufacturer | Switch family      | Series      | Stem type   |
| ------------ | ------------------ | ----------- | ----------- |
| Kailh        | Choc V1            | `PG1350`    | Dual prong  |
| Kailh        | Choc V2            | `PG1353`    | MX cross    |
| Kailh        | Mini Choc          | `PG1232`    | Proprietary |
| Gateron      | Low Profile 1.0    | `KS-27`     | MX cross    |
| Gateron      | Low Profile 2.0    | `KS-33`     | MX cross    |
| Gateron      | Low Profile 3.0    | `KS-33`     | MX cross    |
| Cherry       | MX Low Profile     | `MX LP`     | MX cross    |
| Cherry       | MX Low Profile 2.0 | `MX LP 2.0` | MX cross    |
| Cherry       | ML                 | `ML1A`      | Proprietary |

### <i class="fas">3.</i> Electro Magnetic Hall Effect (HE) / TMR

`[[TODO: Cover HE/TMR Switches]]`

### <i class="fas">4.</i> Electro Capacitive (EC)

`[[TODO: Cover EC Switches]]`

### <i class="fas">5.</i> Other form-factors

**Medium-profile (MP) switches**

These occupy the space between conventional MX and low-profile switches, generally retaining aspects of the MX form factor.  These include:

| Manufacturer | Switch family               |
| ------------ | --------------------------- |
| Tecsee       | Medium / Half-height        |
| Outemu       | Medium-low / Half-height MX |

**Ultra-low-profile (ULP) switches**

These are primarily designed for notebooks and exceptionally thin keyboards.

| Manufacturer | Switch family        |
| ------------ | -------------------- |
| Cherry       | MX Ultra Low Profile |
| Kailh        | PG1316 / PG1316S     |
| Kailh        | PG1442               |

This guide considers these switch types to be **out of scope**{: .text-danger}.

**Other switch technologies**

Some switch technologies are hard for a custom maker to build with. These include:

- Optical (digital and analog): each key needs an infrared LED and a light sensor on the PCB. Their positions change from brand to brand, and the LEDs use much more power than a standard switch matrix.
- Rubber dome and membrane: few hobby parts exist.
- Buckling spring: the switches need a special frame, and few parts exist.
- Inductive: these switches are rare and mostly proprietary.

This guide considers these switch technologies to be **out of scope**{: .text-danger}.

**Vintage switch technologies**

There is a subgroup of keyboard-making enthusiasts who develop new keyboards around vintage keyboard technologies. This is an interesting segment of custom keyboard building, driven not by the intention of manufacturing in volume, but rather by the pursuit of personal, one-off projects. It is built on the premise of salvaging retro "donor" keyboards for their switches, keycaps and stabilisers, and then designing new PCBs and cases around those components. Switch technologies encountered in this space include Alps SKCL/SKCM (Complicated Alps), Alps SKCC (Tall Alps), Omron B3G and B3G-S, Hi-Tek Series 725 (Space Invaders), SMK (Monterey), Futaba MA, Mitsumi mechanical switches and early Cherry M-series switches.

This guide considers these switch technologies to be **out of scope**{: .text-danger}.

## Mounting options

### <i class="fas">1.</i> Integrated plate {#integrated-plate}

<img src="../../assets/img/0/4/mount-integrated.svg" alt="Integrated plate cross-section" class="mount-image zoomable" />

The top frame includes the cutouts for the switches. It is one part, milled from a single block of material. There is no plate per-se. The switches clip into the top of the case.

This design removes a part, so it is easier and cheaper to machine, and it gives the board a clean look. But the solution is rigid, so the typing feel is stiff. If the top frame is the only part that holds the assembly, the board also tends to be louder than buffered solutions.

### <i class="fas">2.</i> Tray mount {#tray-mount}

<img src="../../assets/img/0/4/mount-tray.svg" alt="Tray mount cross-section" class="mount-image zoomable" />

The PCB screws directly into threaded posts in the bottom of the case. The plate has holes above each post, so you can reach the screws with a screwdriver.

Many 60% cases use the same post positions *(following the venerable GH60 design)*, so one tray-mount case fits many PCBs. The case is also cheap *(because it is a single part)* and easy to machine. The disadvantage is a stiff typing feel, because the PCB screws directly into the case.

### <i class="fas">3.</i> Sandwich mount {#sandwich-mount}

<img src="../../assets/img/0/4/mount-sandwich.svg" alt="Sandwich mount cross-section" class="mount-image zoomable" />

The bottom case, the plate and the top frame stack on top of each other. Screws go up from the bottom through all the layers. The top frame is optional, so you can build a very low case. This mounting option is common in stacked acrylic (also sold as Perspex&trade; or Plexiglas&trade;) case designs.

A sandwich case is cheap and easy to design, and it suits laser-cut acrylic or 3D-printed layers. The case holds the plate around its full edge, so the sound and feel are consistent. The disadvantage is a stiff typing feel.

### <i class="fas">4.</i> Top mount {#top-mount}

<img src="../../assets/img/0/4/mount-top.svg" alt="Top mount cross-section" class="mount-image zoomable" />

Screws attach the plate to the underside of the top frame. The top frame then attaches to the bottom case.

Top mount gives a consistent sound and feel, and it allows many design variations. It works with both hard and soft plate materials. You will need a custom plate with mounting tabs that match your case.

### <i class="fas">5.</i> Bottom mount {#bottom-mount}

<img src="../../assets/img/0/4/mount-bottom.svg" alt="Bottom mount cross-section" class="mount-image zoomable" />

Screws attach the plate to the bottom case. Unlike a sandwich mount, the top frame usually hides these fixing points.

Bottom mount gives a more consistent sound and feel than top mount. Like top mount, it needs a custom plate that matches your case.

### <i class="fas">6.</i> Buffer-style (isolation) mount

In a buffer-style mount, the plate *(or the PCB)* does not touch the case directly. A soft material sits between them and absorbs vibration.

!!! Tip
    You can add a "buffer" to most of the mounting styles above with grommet-shaped O-rings on the mounting posts. Variations of these are often called "burger mounts" (because the O-ring is the patty in the burger).

The soft material gives a softer and quieter typing feel. It also absorbs small size differences between parts. But a buffer adds parts and design work, so these cases tend to cost more. Most soft materials also have a "shelf life" and will need maintenance or replacement over time. *(Though this is measured in years.)*

#### Gasket mount

<img src="../../assets/img/0/4/mount-gasket.svg" alt="Gasket mount cross-section" class="mount-image zoomable" />

Strips of foam or rubber sit on tabs at the edge of the plate. The top frame and the bottom case squeeze these strips, called gaskets, and hold the plate between them. Poron&trade; foam is a common gasket material.

Gasket mount is the most popular buffer style. It gives a soft, even typing feel and a quiet sound. But the feel depends on the gasket material and thickness, so the right feel often takes several tries.

#### Sock mount

<img src="../../assets/img/0/4/mount-sock.svg" alt="Sock mount cross-section" class="mount-image zoomable" />

A rubber sleeve, or "sock", wraps around the edge of a plate protrusion. The plate and its sock then sit in a slot in the case.

The sock isolates the full edge of the plate, and the plate needs no screws. But the slot and the sock must fit precisely. It is also likely that the sock will need to be custom made, that can add sourcing and maintenance complexity to the design.

#### Tadpole mount

<img src="../../assets/img/0/4/mount-tadpole.svg" alt="Tadpole mount cross-section" class="mount-image zoomable" />

Small rubber or silicone bumpers, named for their tadpole shape, connect tabs on the plate to the case.

Some tadpoles have a spool shape instead, like a cotton reel. Two round flanges connect through a narrow neck. The neck slides into a U-shaped slot at the end of a plate tab, and the flanges cushion the tab from above and below.

These are especially useful as adding or remove tadpoles can change the feel of the keyboard. Tadpoles are also often sold in different hardness levels, so you can fine-tune the typing feel. Worn parts are also easy to replace. But the tadpoles are custom parts, and few suppliers make them.

#### Split O-ring mount

<img src="../../assets/img/0/4/mount-o-ring.svg" alt="Split O-ring mount cross-section" class="mount-image zoomable" />

Small T-shaped tabs stick out from the edge of the plate, like the tabs on a file folder. A medium-sized rubber O-ring is fitted over each tab. This assembly sits between the top frame and the bottom case, and the O-ring forms the buffer above and below each tab.

!!! Info
    Do not confuse this mount with the gummy O-ring mount below. These are a set of short o-rings that wrap around tabs on the plate.

O-rings are cheap standard parts, and they are easy to replace.

#### Other types

Not every isolation mount uses a soft material. Some mounts use a spring, a magnet or the shape of a part instead. Common examples include:

- Leaf-spring: long, thin arms on the plate connect it to the case. As you type, the arms bend like the leaf springs on a car.
- Butterfly leaf-spring: two spring arms spread out from one mounting point, like wings, so that the point flexes evenly.
- Coil-spring: small coil springs sit between the plate and the case at each mounting point.
- Torsion-beam: a narrow beam connects each plate tab to the case. As you type, the beam twists instead of bending.
- Lattice-block: blocks with an open lattice structure sit between the plate and the case and compress like a spring. These blocks are often 3D printed.
- Magnetic levitation: magnets that push against each other hold the plate away from the case. The plate floats with no direct contact.
- Floating pogo-pins: spring-loaded pins (pogo pins) hold up the PCB, so that the assembly floats.
- Relief-cut: cuts in the plate or the PCB around the mounting points let those areas flex.
- Wave-spring: wave springs (flat, wavy springs that need less height than a coil spring) sit at the mounting points.

Most of these solutions are rare and expensive, so this guide only lists them here and does not give them their own sections.

### <i class="fas">7.</i> Gummy O-ring mount {#gummy-o-ring-mount}

<img src="../../assets/img/0/4/mount-gummy.svg" alt="Gummy O-ring mount cross-section" class="mount-image zoomable" />

One large rubber O-ring wraps around the edge of the plate and PCB assembly. People often call this a "friction fit", but many misunderstand what the name means. The O-ring adds some lateral friction, but its main job is sound isolation. It keeps the assembly away from the case walls.

Most of the force is downward (as you type), so posts inside the case hold the assembly up. The O-ring sits on these posts, and the posts stop the assembly from moving down. Your case must have these posts, and your PCB must have cutouts to accommodate them. Without them, the PCB bottoms out (touches the case floor) and can cause short circuits.

This mount gives a very soft and bouncy feel, and the plate needs no screws. But the assembly can move or tilt in the case.

### Plateless

All the illustrations above show the mount relative to the plate. But most of the options (except *Integrated plate*, *Tray mount* and *Gummy O-ring*) can also use the PCB as the mounting point. Both approaches are common, but plate mounting is slightly more popular, for these reasons:

- Third-party PCBs: many builders buy a standard PCB, for example a GH60-compatible 60% PCB. These PCBs have holes for tray mount, but no tabs for other mounts. So the case designer puts the mounting points on the plate.
- Cost: a plate is cheap and quick to make, for example with a laser cutter. A PCB costs more. If a mounting tab is wrong, you must order a new PCB.

However, if you design the mount on the PCB, you *can* make a **plateless** build.

A plateless build is more flexible, so the typing can feel softer. But it is harder to solder the switches in alignment.

If you make a plateless build, keep these points in mind:

- Use 5-pin switches, because the extra pegs make alignment easier.
- Use PCB-mount stabilizers (the parts that keep long keys, such as the space bar, level). Plate-mount stabilizers need a plate.
- Do not use hot-swap sockets. If you pull a keycap on a plateless board, the switch comes out of the socket with it.

A design can also mix mounting options and spread them across the plate and the PCB. For example, one case can have mounting points for both a plated build and a plateless build.

## Mounting points

Along with mounting styles, you will also need to decide how many mounting points the plate *(or the PCB)* needs, and where they go.

### How many mounting points

The mounting points must give the assembly structural integrity *(the ability to keep its shape and position under load)*. The plate must stay flat and in place as you type. Many designers add a lot of mounting points to get this. But a plate, in metal or in plastic, needs less support than you think.

The effect of the number of mounting points depends on the mounting style:

- Hard mounts (*tray*, *sandwich*, *top* and *bottom* mount): the screws make the plate rigid from the start. More mounting points add little to the typing feel. They only add parts and machining work.
- *Buffer*-style mounts: each gasket, tadpole or O-ring is a soft support. More supports make the plate stiffer, and fewer supports let it flex more. Here the number of mounting points has a direct effect on the typing feel.

Use only as many mounting points as you need for structural integrity. If you use a buffer-style mount and want a stiffer feel, add more.

With a buffer-style mount, you can also design more mounting points than the board needs, and make some of them optional. The user can then add or remove buffers at the optional points to tune the typing feel, as described in [Tadpole mount](#tadpole-mount).

### Positioning the mounting points

#### Balance

Spread the mounting points evenly across the plate, so that each point carries a similar share of the load. If the points sit close together on one side, the other side flexes more. The typing feel then changes from one side of the board to the other. Also avoid large areas with no support near them.

#### The space bar

Keys near a mounting point feel stiffer than the other keys. Since the space bar is pressed more often than almost any other key, you'd want to consider not placing mounting points directly near the space bar switch. Rigid space bars tend to feel unnecessarily hard, and loud.

When possible, move the mounting points away from the space bar switch. If balance needs a point near the bottom center of the plate, move it to one side. If you can, put it between the space bar and the modifier keys next to it.

<i class="asterism fas">*</i>
