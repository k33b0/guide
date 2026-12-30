---
title: Getting Started
author: silvinor
style: >-
  .centered {
    margin-left: auto;
    margin-right: auto;
    display: block;
  }
  .w50 {
    max-width: 50% !important;
  }
---

# Getting Started: <small class="text-muted">Making a Case</small>

## Introduction

In this chapter we design an aluminium case to fit your keyboard PCB, made on a CNC machine. By the end you will have the principles to design your own case, and files ready to send to a machine shop.

This is not a FreeCAD course or tutorial. Good ones already exist, and a repeat here will only bury the part you came for. Instead, we look at each part of the case in turn: what it does, which sizes matter, and why.

| | | |
|:---:|:---:|:---:|
| ![](../assets/img/2/1/end-view-1.png){: .darken .shadow} | ![](../assets/img/2/1/end-view-2.png){: .darken .shadow} | ![](../assets/img/2/1/end-view-3.png){: .darken .shadow} |

### Which material?

You can make a keyboard case from metal, plastic, wood or acrylic. The material affects the weight, sound, look and price of the keyboard. It also affects the design, because each material has its own strength and its own way to hold a screw. In this chapter we use aluminium: it is strong, it is easy to machine, and it holds a screw thread well.

The material also limits how you can make the case. A CNC machine can cut all four materials. Most home 3D printers print only plastic, such as PLA.

### CNC or 3D printed?

If you want to 3D print your case, the same principles apply. You build the model in the same way and in the same order. Only some of the sizes and details change:

- **Walls:** Weaker materials need thicker walls. A printed plastic case needs thicker walls than a metal one.
- **Screw holes:** You can cut threads directly into metal. Softer materials, such as plastic and wood, usually work better with metal inserts.
- **Overhangs and fine details:** The two methods make shapes in opposite ways, so each has different limits:
    - A 3D printer adds material in layers, from the floor of the case upwards. It can print some overhangs without help. For larger ones, the slicer (the software that prepares the model for printing) can add supports.
    - A CNC machine removes material from a solid block, so the milling bit must be able to reach every surface that it cuts. The block can be turned to cut from another side, but each extra turn adds to the cost. Tight shapes, such as 0.5 mm (20 mil) chamfers, need small bits. The shaft of a small bit can be thicker than its cutting head, so fine details are harder to cut deep inside the case.

### Before you start

You will need:

- FreeCAD 26.3. Older versions can look different, and they cannot always open the example files correctly.
- A 3D model of your PCB, exported from KiCad as a STEP file.
- The finished example case:
    - <a href="../download/21-plate.fcstd" class="text-decoration-none"><i class="fa fa-file"></i> <tt>21-plate.fcstd</tt></a>
    - <a href="../download/21-top.fcstd" class="text-decoration-none"><i class="fa fa-file"></i> <tt>21-top.fcstd</tt></a>
    - <a href="../download/21-bottom.fcstd" class="text-decoration-none"><i class="fa fa-file"></i> <tt>21-bottom.fcstd</tt></a>

You must also know how to draw a simple sketch, fully constrain it and pad it into a solid. If that is new to you, watch [MangoJelly](https://www.youtube.com/@MangoJellySolutions)'s [FreeCAD 1.1 Course: From Zero to 3D Print](https://www.youtube.com/playlist?list=PLWuyJLVUNtc0nxESb5FWZW_xTbO4O9JLt) first. It takes about two hours. It was made for the version before 26.3, so some screens will look different, but the basics are the same.

### How this chapter works

You build a FreeCAD model in steps, and each step builds on the one before it. The first step turns a sketch (a flat 2D drawing) into a simple solid shape. Later steps use more sketches to add or remove material. FreeCAD calls these two actions *pad* (extrude) and *pocket* (cut).

We will build the case as separate parts: first the plate, then the top, and finally the bottom. At the end, we will use an assembly to show the complete case. The assembly also uses some ready-made parts, such as fasteners and STEP models.

Keep the example files open as you read. If you get stuck, open the same sketch in the example and compare it with yours.

## Key measurements

### Plate, PCB and Case

![](../assets/img/2/1/key-case-dims.svg){: .centered .w50}

The drawing shows a slice through the case, with one switch in place. Five heights set the size of the space inside. The table gives them for two example designs. *Flex* is how far the plate and the PCB move down when you press a key.

| | Measurement | Min | x̄ | Max |
|---|---|:---:|:---:|:---:|
| **A** | Top of the case to the top of the plate | 0 mm (0 mil) | 7.5 mm (295 mil) | ꝏ |
| **B** | Plate thickness | | 1.5 mm (59 mil) | |
| **C** | Bottom of the plate to the top of the PCB | | 3.5 mm (138 mil) | | 
| **D** | PCB thickness | 1.2 mm (47 mil) | 1.6 mm (63 mil) | |
| **E** | Bottom of the PCB to the floor of the case | 2.9 mm (114 mil) | 3.4mm (134 mil) | 4.0 mm (157 mil) |
| **B + C + D + E** | Top of the plate to the floor of the case | **9.5 mm (374 mil)** | | **10.6 mm (417 mil)** |

Some of these heights are your choice, and some are not:

- **A** sets how much of the switches and keycaps the case hides. A larger value hides more, but it also makes the case taller. A sane height that works with most MX-style switches and keycaps is about 7.5mm (295 mil), but can be as low as nothing.
- **B + C** is always 5 mm (197 mil) for MX switches, because the switch rests on both the plate and the PCB. If you use a thicker plate, C gets smaller by the same amount. For example, a 1.6 mm (63 mil) plate leaves 3.4 mm (134 mil) for C.
- **D** is usually 1.6 mm (63 mil). A thinner PCB, such as 1.2 mm (47 mil), bends more easily and was at one time popular for "flex" PCBs.
- **E** must leave room for the switch pins and for any parts on the bottom of the PCB. It must also leave room for flexing / downward bending, or the switch pins can hit the floor when you type. A stiff design can go as low as 2.9 mm (114 mil). A very flexible design can need more than 4 mm (157 mil).
- **D + E** must stay the same if you use a thinner PCB. This space is there for the switch pins and the centre post, and their depth is fixed relative to the top of the plate. A thinner PCB does not move them up, so E must grow by the amount that D shrinks. For example, a 1.6 mm (63 mil) PCB with 3.4 mm (134 mil) for E gives 5 mm (197 mil) in total. With a 1.2 mm (47 mil) PCB, E becomes 3.8 mm (150 mil).

### Tolerances

When one part must fit inside another, you cannot design to exact sizes. No machine makes a part to the exact size on its drawing. Each real part is a little larger or smaller. The *tolerance* is how far a part can be from its drawing size and still pass inspection.

Your PCB and your case each have their own tolerance:

- A PCB maker cuts the board outline to about ±0.1–0.2 mm (±4–8 mil).
- A machine shop cuts an aluminium case to a general tolerance class from ISO 2768-1, unless your drawing gives a tighter one. The standard has four classes: *f* (fine), *m* (medium), *c* (coarse) and *v* (very coarse). Most shops use class *m* by default. Class *f* costs more.

In ISO 2768-1, the tolerance grows with the length that is measured. The table shows the values for straight lengths, with three keyboard sizes as examples:

| Nominal length | Example | *f* (fine) | *m* (medium) |
|---|---|:---:|:---:|
| over 30 up to 120 mm | Numpad height, 6.25u: 119.06 mm (4688 mil) | ±0.15 mm (6 mil) | ±0.3 mm (12 mil) |
| over 120 up to 400 mm | 60% width, 15u: 285.75 mm (11250 mil) | ±0.2 mm (8 mil) | ±0.5 mm (20 mil) |
| over 400 up to 1000 mm | Full-size width, 23u: 438.15 mm (17250 mil) | ±0.3 mm (12 mil) | ±0.8 mm (31 mil) |

The standard has a second table for outside radii and chamfer heights. A 0.5 mm (20 mil) chamfer has a tolerance of ±0.2 mm (8 mil) in both classes. That is 40% of its size.

Now take the worst case. You draw the pocket for a 60% PCB at exactly 285.75 mm, with no gap. The PCB maker cuts the board 0.2 mm (8 mil) too wide. The machine shop cuts the pocket 0.5 mm (20 mil) too narrow, which is still in class *m*. Both parts pass inspection, but the PCB is now 0.7 mm (28 mil) wider than the pocket. The mount cannot work, and the PCB does not even go into the case.

To prevent this, add the two tolerances together and make the gap larger than the total. A gap of 0.5 mm (20 mil) on each side is a good general rule. It gives 1 mm (39 mil) across the width, which is more than the 0.7 mm (28 mil) worst case for a 60% case.

The rule has a limit on large boards. A full-size case in class *m* can be 0.8 mm (31 mil) too small, and its PCB 0.2 mm (8 mil) too large. That is 1 mm (39 mil) in total, so the gap is used up completely. For a full-size case, use a larger gap or ask for class *f*.

The gap also changes in the other direction. In the best case, the PCB is 0.2 mm (8 mil) too small and the pocket 0.5 mm (20 mil) too large. The gap then grows to 1.7 mm (67 mil) across the width. Your mount must work at both ends of this range. A gummy O-ring mount has room for this. The cord is about 3.5 mm (138 mil) thick. A change of less than 1 mm (39 mil) on each side still leaves it room to work.

!!! Tip "Note"
    Best and worst cases are seldom eventualities. It is reasonable to work with a 0.5 mm (20 mil) tolerance as a "rule of thumb" for most cases.

<i class="asterism fas">*</i>
