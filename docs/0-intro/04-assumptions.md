---
title: Assumptions
style: >-
  .highlight .err {
    border: none !important;
  }
---

# Assumptions & Requirements

For this guide we'll build a standard numerical pad (*numpad*).

This will use standard MX-style switches, with standard MX-Keycaps, giving us a cap bounding size of **19.05mm** (750 mil [.75 inch]). We'll refer to this size a "U" (or *unit* [of measure]).

We will build a standard 17-key pad, with an additional 4-key top row (F-row) - that we will use for an Escape key and standard media controls.
As optionals we will account for 1U keys instead of the 3 &times; 2U keys on a key pad.

![](../assets/img/kle-render-display.png)

!!! Tool "KLE" 
    Most custom keyboards builder use the venerable online tool [Keyboard Layout Editor](https://www.keyboard-layout-editor.com), developed back in 2013 by [Ian Prest](https://github.com/ijprest/keyboard-layout-editor). Yes, it's showing its age, but was licenced under a non permissive licence, that specifically prohibits forking and re-editing. The original author does not seem to be interested in maintaining it, so it's considered <abbr title="Open-source software whose owners neither actively maintain it nor permit the community to assume its maintainership, effectively holding the project's future development hostage.">Hostageware</abbr>.  
    In the age of AI many developers have made *vibe-coded* variants, and you're welcome to use these. But they're a dime a dozen now and really impossible to list as sure-bet alternatives.

!!! Download
    [KLE](https://keyboard-layout-editor.com) file for this can be downloaded from [kle-render-display.json5](../../download/kle-render-display.json5)

??? Source
    ```json5
    ["Esc","<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25},"Num Lock","/","*","-"],
    ["7\nHome","8\n<i class='fa fa-arrow-up'></i>","9\nPgUp",{h:2},"+"],
    ["4\n<i class='fa fa-arrow-left'></i>",{n:true},"5","6\n<i class='fa fa-arrow-right'></i>"],
    ["1\nEnd","2\n<i class='fa fa-arrow-down'></i>","3\nPgDn",{h:2},"Enter"],
    [{w:2},"0\nIns",".\nDel"]
    ```

<!--

??? Info "Why is this tool so old?"
    

### KLE for display

```json5
["Esc","<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
[{y:0.25},"Num Lock","/","*","-"],
["7\nHome","8\n<i class='fa fa-arrow-up'></i>","9\nPgUp",{h:2},"+"],
["4\n<i class='fa fa-arrow-left'></i>",{n:true},"5","6\n<i class='fa fa-arrow-right'></i>"],
["1\nEnd","2\n<i class='fa fa-arrow-down'></i>","3\nPgDn",{h:2},"Enter"],
[{w:2},"0\nIns",".\nDel"]
```



### KLE for Via or Vial *(with matrix co-ordinates)*

```json5
 ["5,0","5,1","5,2", "5,3"],
 [{y:0.25},"0,0", "0,1", "0,2", "0,3"],
 ["1,0", "1,1", "1,2", {"h": 2}, "1,3"],
 ["2,0", "2,1", "2,2"],
 ["3,0", "3,1", "3,2", {"h": 2}, "3,3"],
 [{"w": 2}, "4,0", "4,2"]
```

![](../assets/img/kle-render-matrix.png)

### KLE for plate generators

```json5
[{a:7},"","","",""],
[{y:0.25},"","","",""],
["","","",{h:2},"H2",{x:-1,g:true},""],
[{g:false},"","","",{g:true},""],
[{g:false},"","","",{h:2},"H2",{x:-1,g:true},""],
[{g:false,w:2,_rs:180},"W2",{x:-2,g:true},"","",{g:false},"",{g:true},""]
```

![](../assets/img/kle-render-plates.png)

-->
