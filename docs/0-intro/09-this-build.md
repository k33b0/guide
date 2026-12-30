---
title: This build
author: silvinor
style: >-
  .highlight .err {
    border: none !important;
  }
---

# This Build: <small>Assumptions & Requirements</small>

For this guide we'll build a standard numerical pad (*numpad*).

This will use standard MX-style switches, with standard MX-Keycaps, giving us a cap bounding size of **19.05mm** (750 mil [.75 inch]). We'll refer to this size a "U" (or *unit* [of measure]).

We will build a standard 17-key pad, with an additional 4-key top row (F-row) - that we will use for an Escape key and standard media controls.
As optionals we will account for 1U keys instead of the 3 &times; 2U keys on a key pad.

![](../assets/img/0/9/kle-render-display.png){: .invert .shadow}

!!! Tool "KLE" 
    Most custom keyboard makers use the venerable online tool [Keyboard Layout Editor](https://www.keyboard-layout-editor.com), developed back in 2013 by [Ian Prest](https://github.com/ijprest/keyboard-layout-editor). Yes, it's showing its age, but was licenced under a non permissive licence, that specifically prohibits forking and re-editing. The original author does not seem to be interested in maintaining it, so it's considered <abbr title="Open-source software whose owners neither actively maintain it nor permit the community to assume its maintainership, effectively holding the project's future development hostage.">Hostageware</abbr>[^1].  
    However, in the age of AI many developers have made *vibe-coded* variants, and you're welcome to use these. But they're a dime a dozen now and really impossible to list as sure-bet alternatives.

!!! Download
    [KLE](https://keyboard-layout-editor.com) file for this can be downloaded from [kle-render-display.json5](../download/kle-render-display.json5)

??? Source
    ```json5
    ["Esc","<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25},"Num Lock","/","*","-"],
    ["7\nHome","8\n<i class='fa fa-arrow-up'></i>","9\nPgUp",{h:2},"+"],
    ["4\n<i class='fa fa-arrow-left'></i>",{n:true},"5","6\n<i class='fa fa-arrow-right'></i>"],
    ["1\nEnd","2\n<i class='fa fa-arrow-down'></i>","3\nPgDn",{h:2},"Enter"],
    [{w:2,_rs:180},"0\nIns",".\nDel"]
    ```

## The design decisions / feature list

In putting together a viable and buildable keyboard we had to make some decisions that where constrained by this guides premise - an introduction the the *basic* concepts of keyboard design.  As such, we will be limited to a feature light list:

- Numerical Pad (standard 17-key numpad), with F-row (4 additional keys)
- RP2040 MCU *[wired only]*
- USB-C via a UDB C3 daughter board
- Full CNC Aluminium, 2-part case
    - with hidden mounting screws
- 7&deg; typing angle
- QMK firmware
- Via support (with external json file)

Other topics will be discussed in the content - the above list pertains to the viable outcome of following the guide. Your case will be different, and it's assumed you can distinguish where your requirements will be different from the ones followed here.

<i class="asterism fas">*</i>

[^1]: That is an opinion of the authors of this guide.
