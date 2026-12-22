---
title: How to
---

# How to use this guide

## Pick a starting point

There is no required order. Most people don't start from nothing: they have a keyboard, or part of one, and want to make **one** part of it themselves:

<dl>
  <dt><b>I have a keyboard and want a new PCB for it.</b></dt>
  <dd>Start with the <a href="../../pcb/get-started/">PCB</a> section. Your existing case sets the outline, the mounting points and the USB position, and the PCB section shows how to measure and match them.</dd>
  <dt><b>I bought a PCB and want a case for it.</b></dt>
  <dd>Start with the <a href="../../case/get-started/">case</a> section. The PCB's dimensions (or its STEP model, if the maker publishes one) set the case's size, its mounting points and the USB opening.</dd>
  <dt><b>I have a keyboard and want my own firmware on it.</b></dt>
  <dd>Go straight to the <a href="../../firmware/get-started/">firmware</a> section.</dd>
  <dt><b>I want to design a whole keyboard.</b></dt>
  <dd>Read <a href="../welcome/">Welcome</a>, then the <a href="../../pcb/get-started/">PCB</a>, the <a href="../../case/get-started/">case</a> and the <a href="../../firmware/get-started/">firmware</a>, applying each step to your own layout as you go.</dd>
</dl>

If you're designing both the case and the PCB, neither can go first: the case needs to know how big the PCB is, and the PCB needs to know where the case puts its screws. So both start from one shared page, **Shared dimensions**. It holds the switch grid, the board outline, the mounting points, the USB-C position and the keep-out areas. The example's files are in the checkpoints if you need a reference for the part you aren't making.

Each part opens with a **"What you need from the other parts"** box, so you know which files to download before you start.

## Checkpoints

Most chapters end with a checkpoint: a link to the example's design files exactly as that chapter left them. Use them to compare with your own design, or to see how a step turned out on the numpad. That's not cheating, it's version control.

!!! Success "Checkpoint"
    This is what a checkpoint looks like.

!!! Note "Placeholder links"
    While the guide is being written, links to pending files look like `[[TODO: short description]]`.

## Boxes you'll see

The guide uses the same box types the same way everywhere:

!!! Tip
    A shortcut or a better way to do something.

!!! Info
    Background: why something works the way it does.

!!! Warning
    Getting this wrong costs you time or money, such as a board re-spin or a re-machined case.

!!! Danger
    Getting this wrong can damage parts, your computer's USB port, or you.

??? Note "Going deeper (click to open)"
    A collapsed box holds optional detail. Open it if you're curious, skip it if you're not.

<i class="asterism fas">*</i>
