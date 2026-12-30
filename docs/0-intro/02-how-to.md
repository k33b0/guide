---
title: How to
author: silvinor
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

---

If you're designing both the case and the PCB, neither can go first: the case needs to know how big the PCB is, and the PCB needs to know where the case puts its screws. So both start from one shared plan, a plan on **Shared dimensions**, layout and mounting methodologies. It holds the switch grid, the board outline, the mounting points, the USB-C position and the keep-out areas, amongst other considerations. 

For this guide we will build a numerical pad (numpad) and it's shared decisions are tabled in ["This build"](09-this-build.md).

<i class="asterism fas">*</i>
