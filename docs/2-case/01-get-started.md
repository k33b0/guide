---
title: Getting Started
---

# Getting Started: <small class="text-muted">Making a Case</small>

## Introduction

In this chapter we design an aluminium case to fit your keyboard PCB, made on a CNC machine. By the end you will have the principles to design your own case, and files ready to send to a machine shop.

This is not a FreeCAD course. Good ones already exist, and a repeat here will only bury the part you came for. Instead, we look at each part of the case in turn: what it does, which sizes matter, and why.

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
- The finished example case: `[[TODO: link to file]]`

You must also know how to draw a simple sketch, fully constrain it and pad it into a solid. If that is new to you, watch [MangoJelly](https://www.youtube.com/@MangoJellySolutions)'s [FreeCAD 1.1 Course: From Zero to 3D Print](https://www.youtube.com/playlist?list=PLWuyJLVUNtc0nxESb5FWZW_xTbO4O9JLt) first. It takes about two hours. It was made for the version before 26.3, so some screens will look different, but the basics are the same.

### How this chapter works

You build a FreeCAD model in steps, and each step builds on the one before it. The first step turns a sketch (a flat 2D drawing) into a simple solid shape. Later steps use more sketches to add or remove material. FreeCAD calls these two actions *pad* (extrude) and *pocket* (cut).

We will build the case as separate parts: first the plate, then the top, and finally the bottom. At the end, we will use an assembly to show the complete case. The assembly also uses some ready-made parts, such as fasteners and STEP models.

Keep the example files open as you read. If you get stuck, open the same sketch in the example and compare it with yours.

## Key measurements

![](../assets/img/2/1/key-case-dims.svg)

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

<i class="asterism fas">*</i>
