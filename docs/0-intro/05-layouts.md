---
title: Layout
author: silvinor
style: >-
  .highlight .err {
    border: none !important;
  }
---

# Layout Decisions

You probably already have a layout (or keyboard size) in mind, but this page summarizes them for reference.

## Layouts, by size

Each size removes or compacts key groups from the full-size layout. A full-size board has five key groups:

- The alphanumeric keys, with the modifier keys (Shift, Ctrl, Alt and Win) around them
- The function row (Esc and F1 to F12)
- The navigation cluster (Insert, Delete, Home, End, Page Up and Page Down)
- The arrow keys
- The number pad

Smaller layouts often move the missing functions to a firmware invoked layer. A layer is a second set of key functions.

### Full Size

A full-size layout is what most commercial and office keyboards use. In the custom keyboard space these are rare and are usually offered by larger makes as a "full compliment" offering.

#### 104

The 104-key layout is the standard US (ANSI) full-size keyboard. It's derived from the 101-key layout of the IBM Model M from the mid-1980s. With Windows 95, commercial keyboards added two Windows keys and a Menu key, and the total became 104. The ISO version has 105 keys.

![](../assets/img/0/5/layout-104.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:1},"F1","F2","F3","F4",{x:0.5},"F5","F6","F7","F8",{x:0.5},"F9","F10","F11","F12",{x:0.25},"PrtSc","Scroll Lock","Pause\nBreak",{x:0.25,c:"#eeeeee",g:true,a:7,w:4,h:1.125},"",{x:-4,c:"#cccccc",g:false,a:4,d:true},"Num Lock\n\n\n\n<i class='fa fa-square'></i>",{x:0.5,d:true},"Caps Lock\n\n\n\n<i class='fa fa-square'></i>",{x:0.5,d:true},"Scroll Lock\n\n\n\n<i class='fa fa-square'></i>"],
    [{y:0.5},"~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace",{x:0.25},"Insert","Home","PgUp",{x:0.25},"Num Lock","/","*","-"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\",{x:0.25},"Delete","End","PgDn",{x:0.25},"7\nHome","8\n<i class='fa fa-arrow-up'></i>","9\nPgUp",{h:2},"+"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter",{x:3.5},"4\n<i class='fa fa-arrow-left'></i>",{n:true},"5","6\n<i class='fa fa-arrow-right'></i>"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:2.75},"Shift",{x:1.25},"<i class='fa fa-arrow-up'></i>",{x:1.25},"1\nEnd","2\n<i class='fa fa-arrow-down'></i>","3\nPgDn",{h:2},"Enter"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl",{x:0.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>",{x:0.25,w:2},"0\nIns",".\nDel"]
    ```

#### 108

This layout adds four additional keys above the number pad, where most 104-key boards put the lock indicator lights. These are usually mapped to media keys (play/pause, mute, volume down and volume up).

![](../assets/img/0/5/layout-108.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:1},"F1","F2","F3","F4",{x:0.5},"F5","F6","F7","F8",{x:0.5},"F9","F10","F11","F12",{x:0.25},"PrtSc","Scroll Lock","Pause\nBreak",{x:0.25,f2:1},"<i class='fa fa-play'></i>\n<i class='fa fa-pause'></i>",{fa:[5]},"<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25,f:3},"~\n`",{f:3},"!\n1",{f:3},"@\n2",{f:3},"#\n3",{f:3},"$\n4",{f:3},"%\n5",{f:3},"^\n6",{f:3},"&\n7",{f:3},"*\n8",{f:3},"(\n9",{f:3},")\n0",{f:3},"_\n-",{f:3},"+\n=",{f:3,w:2},"Backspace",{x:0.25,f:3},"Insert",{f:3},"Home",{f:3},"PgUp",{x:0.25,f:3},"Num Lock",{f:3},"/",{f:3},"*",{f:3},"-"],
    [{f:3,w:1.5},"Tab",{f:3},"Q",{f:3},"W",{f:3},"E",{f:3},"R",{f:3},"T",{f:3},"Y",{f:3},"U",{f:3},"I",{f:3},"O",{f:3},"P",{f:3},"{\n[",{f:3},"}\n]",{f:3,w:1.5},"|\n\\",{x:0.25,f:3},"Delete",{f:3},"End",{f:3},"PgDn",{x:0.25,f:3},"7\nHome",{f:3},"8\n<i class='fa fa-arrow-up'></i>",{f:3},"9\nPgUp",{f:3,h:2},"+"],
    [{f:3,w:1.75},"Caps Lock",{f:3},"A",{f:3},"S",{f:3},"D",{f:3,n:true},"F",{f:3},"G",{f:3},"H",{f:3,n:true},"J",{f:3},"K",{f:3},"L",{f:3},":\n;",{f:3},"\"\n'",{f:3,w:2.25},"Enter",{x:3.5,f:3},"4\n<i class='fa fa-arrow-left'></i>",{f:3,n:true},"5",{f:3},"6\n<i class='fa fa-arrow-right'></i>"],
    [{f:3,w:2.25},"Shift",{f:3},"Z",{f:3},"X",{f:3},"C",{f:3},"V",{f:3},"B",{f:3},"N",{f:3},"M",{f:3},"<\n,",{f:3},">\n.",{f:3},"?\n/",{f:3,w:2.75},"Shift",{x:1.25,f:3},"<i class='fa fa-arrow-up'></i>",{x:1.25,f:3},"1\nEnd",{f:3},"2\n<i class='fa fa-arrow-down'></i>",{f:3},"3\nPgDn",{f:3,h:2},"Enter"],
    [{f:3,w:1.25},"Ctrl",{f:3,w:1.25},"Win",{f:3,w:1.25},"Alt",{a:7,w:6.25},"",{a:4,f:3,w:1.25},"Alt",{f:3,w:1.25},"Win",{f:3,w:1.25},"Menu",{f:3,w:1.25},"Ctrl",{x:0.25,f:3},"<i class='fa fa-arrow-left'></i>",{f:3},"<i class='fa fa-arrow-down'></i>",{f:3},"<i class='fa fa-arrow-right'></i>",{x:0.25,f:3,w:2},"0\nIns",{f:3},".\nDel"]
    ```

### 980 / 1800

These layouts intend to keep the number pad but remove most of the navigation cluster, so the board is narrower than a full-size board. The name "1800" originated from the Cherry G80-1800, an early keyboard with this layout. The name "980" originated from the Leopold FC980M.

#### 98% Exploded

This layout keeps the gaps between the key groups, like a full-size board. The arrow keys sit below a shorter right Shift key, and one column of navigation keys sits between the main keys and the number pad. The arrow keys are usually offset slightly downward.

![](../assets/img/0/5/layout-102.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:1},"F1","F2","F3","F4",{x:0.5},"F5","F6","F7","F8",{x:0.5},"F9","F10","F11","F12",{x:0.25},"Delete",{x:0.25,f2:1},"<i class='fa fa-play'></i>\n<i class='fa fa-pause'></i>","<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25,f:3},"~\n`",{f:3},"!\n1",{f:3},"@\n2",{f:3},"#\n3",{f:3},"$\n4",{f:3},"%\n5",{f:3},"^\n6",{f:3},"&\n7",{f:3},"*\n8",{f:3},"(\n9",{f:3},")\n0",{f:3},"_\n-",{f:3},"+\n=",{w:2},"Backspace",{x:0.25},"PgUp",{x:0.25},"Num Lock","/","*","-"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P",{f:3},"{\n[",{f:3},"}\n]",{f:3,w:1.5},"|\n\\",{x:0.25},"PgDn",{x:0.25,f:3},"7\nHome",{f:3},"8\n<i class='fa fa-arrow-up'></i>",{f:3},"9\nPgUp",{h:2},"+"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",{f:3},":\n;",{f:3},"\"\n'",{w:2.25},"Enter",{x:0.25},"Home",{x:0.25,f:3},"4\n<i class='fa fa-arrow-left'></i>",{n:true},"5",{f:3},"6\n<i class='fa fa-arrow-right'></i>"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M",{f:3},"<\n,",{f:3},">\n.",{f:3},"?\n/",{w:1.75},"Shift",{x:2.5,f:3},"1\nEnd",{f:3},"2\n<i class='fa fa-arrow-down'></i>",{f:3},"3\nPgDn",{h:2},"Enter"],
    [{y:-0.75,x:14.25},"<i class='fa fa-arrow-up'></i>"],
    [{y:-0.25,w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Win","Ctrl",{x:3.5,f:3,w:2},"0\nIns",{f:3},".\nDel"],
    [{y:-0.75,x:13.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

#### 980 *(1800 Compact)*

This layout removes the middle cluster - the number pad sits directly to the right of the main keys. The navigation functions move to the number pad (usually toggled with the Num Lock key) or to a layer.

![](../assets/img/0/5/layout-99.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:0.25},"F1","F2","F3","F4",{x:0.25},"F5","F6","F7","F8",{x:0.25},"F9","F10","F11","F12",{x:0.25},"F13",{x:0.5,f2:1},"<i class='fa fa-play'></i>\n<i class='fa fa-pause'></i>","<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25},"~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace",{x:0.5},"Num Lock","/","*","-"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\",{x:0.5},"7\nHome","8\n<i class='fa fa-arrow-up'></i>","9\nPgUp",{h:2},"+"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter",{x:0.5},"4\n<i class='fa fa-arrow-left'></i>",{n:true},"5","6\n<i class='fa fa-arrow-right'></i>"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:1.75},"Shift",{x:1.5},"1\nEnd","2\n<i class='fa fa-arrow-down'></i>","3\nPgDn",{h:2},"Enter"],
    [{y:-0.75,x:14.25},"<i class='fa fa-arrow-up'></i>"],
    [{y:-0.25,w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Win","Ctrl",{x:3.5},"0\nIns",".\nDel"],
    [{y:-0.75,x:13.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

#### 96% Compact

This layout is a "compact"/compressed version of the 98% that removes all the gaps. The navigation keys move to the top right row, along the F-row.

![](../assets/img/0/5/layout-100.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","Home","End","PgUp","PgDn","Insert","Delete"],
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace","Num Lock","/","*","-"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\","7","8","9",{h:2},"+"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter","4",{n:true},"5","6"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:1.75},"Shift","<i class='fa fa-arrow-up'></i>","1","2","3",{h:2},"Enter"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Win","Ctrl","<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>","0","."]
    ```

### Ten-key-less / 80%

A ten-key-less (TKL) board removes the number pad from the full-size, which some people call the "ten-key", and leave the navigation cluster. This layout is popular for gaming, because the board is narrower, and the usefulness of the numeric pad is lower.

#### TKL

The standard TKL has 87 keys in ANSI (88 in ISO). It keeps the function row, the navigation cluster and the arrow keys. Interestingly, this layout first appeared in 1986 with the IBM Model M Space Saving Keyboard (SSK).

![](../assets/img/0/5/layout-87.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:1},"F1","F2","F3","F4",{x:0.5},"F5","F6","F7","F8",{x:0.5},"F9","F10","F11","F12",{x:0.25},"PrtSc","Scroll Lock","Pause\nBreak"],
    [{y:0.5},"~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace",{x:0.25},"Insert","Home","PgUp"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\",{x:0.25},"Delete","End","PgDn"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:2.75},"Shift",{x:1.25},"<i class='fa fa-arrow-up'></i>"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl",{x:0.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

#### TKL-F13

This variant adds an extra key, usually called the "F13" key. Many custom boards use this layout as it adds an extra button for macros, or replaces the key with a rotary encoder.

![](../assets/img/0/5/layout-88.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:0.25},"F1","F2","F3","F4",{x:0.25},"F5","F6","F7","F8",{x:0.25},"F9","F10","F11","F12",{x:0.25},"F13",{x:0.25},"PrtSc","Scroll Lock","Pause\nBreak"],
    [{y:0.25},"~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace",{x:0.25},"Insert","Home","PgUp"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\",{x:0.25},"Delete","End","PgDn"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:2.75},"Shift",{x:1.25},"<i class='fa fa-arrow-up'></i>"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl",{x:0.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

### 75%

This size keeps the function row and the arrow keys, but removes the gaps and most of the navigation cluster. The remaining navigation keys sit in one column on the right.

Usually the arrow keys borrow from the 980/1800 position with the shorter right Shift key, but this is not a standardised layout - many variations of this layout exist but can generally be seen as a 65% with function row *(F-row)*.

![](../assets/img/0/5/layout-82.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{x:0.25},"F1","F2","F3","F4",{x:0.25},"F5","F6","F7","F8",{x:0.25},"F9","F10","F11","F12",{x:0.25},"F13",{x:0.25},"Delete"],
    [{y:0.25},"~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace",{x:0.25},"PgUp"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\",{x:0.25},"PgDn"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter",{x:0.25},"Insert"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:1.75},"Shift"],
    [{y:-0.75,x:14.25},"<i class='fa fa-arrow-up'></i>"],
    [{y:-0.25,w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Win","Ctrl"],
    [{y:-0.75,x:13.25},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

### 65%

A 65% board is a 60% board with arrow keys and one column of navigation keys. It has no F-row.

![](../assets/img/0/5/layout-68.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace","Del"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\","Insert"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter","PgUp"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:1.75},"Shift","<i class='fa fa-arrow-up'></i>","PgDn"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Win","Ctrl","<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

### 60%

A 60% board keeps only the alphanumeric keys and the modifier keys. It has no function row, no navigation cluster and no arrow keys, so you reach those functions on a layer. 60% is one of the most popular custom sizes. Many 60% PCBs and cases use the mounting positions of the GH60, an open-source PCB from the geekhack community.

#### 61 / "Poker"

The standard 60% has 61 keys. The name "Poker" comes from the Vortex Poker, an early and popular 60% board.

![](../assets/img/0/5/layout-61.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:2.75},"Shift"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl"]
    ```

#### 62

This variant splits the right Shift key to add a dedicated Fn key.

![](../assets/img/0/5/layout-62.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter"],
    [{w:2.25},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:1.75},"Shift","Fn"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl"]
    ```

#### 64

This variant fits arrow keys into the 60% size. To make space, it shortens the right Shift key and the ZXCV-row is moved ¼U left.

![](../assets/img/0/5/layout-64.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{w:1.5},"|\n\\"],
    [{w:1.75},"Caps Lock","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;","\"\n'",{w:2.25},"Enter"],
    [{w:2},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/","Shift",{a:7},"<i class='fa fa-arrow-up'></i>",{a:4},"Fn"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4},"Alt","Ctrl","<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

### 40%

A 40% board also removes the number row. You reach the numbers and symbols on a layer. These boards are small and light, but the layers take time to learn.

#### 45 / "Minivan"

The Minivan is a 40% board from TheVan Keyboards. It keeps the arrow keys, and it splits the space bar into several keys. These extra keys often hold the layer keys.

![](../assets/img/0/5/layout-45.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc\n~","Q","W","E","R","T","Y","U","I","O","P",{w:1.75},"Backspace"],
    [{a:7,w:1.25},"",{a:4},"A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",":\n;",{w:1.5},"Enter"],
    [{w:1.75},"Shift","Z","X","C","V","B","N","M","<\n,",">\n.","<i class='fa fa-chevron-up'></i>","Fn"],
    [{w:1.25},"Ctrl",{w:1.5},"Win",{w:1.25},"Alt",{a:7,w:2.25},"",{w:2},"",{w:1.5},"",{a:4},"<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-down'></i>","<i class='fa fa-chevron-right'></i>"]
    ```

#### 42 / "Abacus"

This 42-key layout also uses a split space bar and keeps the arrow keys.

![](../assets/img/0/5/layout-42.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc","Q","W","E","R","T","Y","U","I","O","P","Bksp"],
    [{w:1.25},"Tab","A","S","D",{n:true},"F","G","H",{n:true},"J","K","L",{w:1.75},"Enter"],
    [{w:1.75},"Shift","Z","X","C","V","B","N","M",{w:1.25},"Shift","<i class='fa fa-arrow-up'></i>","Del"],
    [{w:1.25},"Ctrl","Win",{w:1.25},"Alt",{a:7,w:2.25},"",{w:2.75},"",{x:0.5,a:4},"<i class='fa fa-arrow-left'></i>","<i class='fa fa-arrow-down'></i>","<i class='fa fa-arrow-right'></i>"]
    ```

### Numeric Pad ("Numpad")

A numpad is a separate board with only the number pad keys. You can use one next to a TKL or smaller board, for example for data entry or spreadsheets. This example adds Esc and three media keys at the F-row.

![](../assets/img/0/5/layout-21.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["Esc",{fa:[5]},"<i class='fa fa-volume-off'></i>","<i class='fa fa-volume-down'></i>","<i class='fa fa-volume-up'></i>"],
    [{y:0.25,f:3},"Num Lock",{f:3},"/",{f:3},"*",{f:3},"-"],
    [{f:3},"7\nHome",{f:3},"8\n<i class='fa fa-arrow-up'></i>",{f:3},"9\nPgUp",{f:3,h:2},"+"],
    [{f:3},"4\n<i class='fa fa-arrow-left'></i>",{f:3,n:true},"5",{f:3},"6\n<i class='fa fa-arrow-right'></i>"],
    [{f:3},"1\nEnd",{f:3},"2\n<i class='fa fa-arrow-down'></i>",{f:3},"3\nPgDn",{f:3,h:2},"Enter"],
    [{f:3,w:2},"0\nIns",{f:3},".\nDel"]
    ```

### Macro Pad

A macro pad is a small grid of keys that you program for shortcuts or macros. Sizes vary. This example has nine keys in a 3 by 3 grid.

![](../assets/img/0/5/layout-9.png){: .invert .shadow}

??? Source "KLE"
    ```json5
    ["","",""],
    ["","",""],
    ["","",""]
    ```


## Regional layouts

The physical layout also changes by region. Each standard changes the shape or the number of some keys, so a plate or PCB for one standard does not always fit another. Many PCBs support more than one standard, for example ANSI and ISO.

- ANSI (American National Standards Institute): the US layout. It has a wide, one-row Enter key and a long left Shift key.
- ISO (International Organization for Standardization): the layout in most of Europe. It has a tall, L-shaped Enter key, a short left Shift key, and one more key between left Shift and Z.
- JIS (Japanese Industrial Standards): the Japanese layout. It has a tall Enter key like ISO, and a short space bar with extra keys on both sides to change the input mode.
- KS (Korean Standard): the Korean layout. It adds Hanja and Han/Yeong keys next to a short space bar. It also features the humorously named Big Ass Enter key (BAE key).

|  |  | 
|:---:|:---:|
| **ANSI** ![](../assets/img/0/5/layout-ansi.png){: .invert .shadow} | **ISO** ![](../assets/img/0/5/layout-iso.png){: .invert .shadow} |
| **JIS** ![](../assets/img/0/5/layout-jis.png){: .invert .shadow} | **KS** ![](../assets/img/0/5/layout-ks.png){: .invert .shadow} |

??? Source "KLE<small>: ISO</small>"
    ```json5
    ["¬\n`","!\n1","\"\n2","£\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=",{w:2},"Backspace"],
    [{w:1.5},"Tab","Q","W","E","R","T","Y","U","I","O","P","{\n[","}\n]",{x:0.25,w:1.25,h:2,w2:1.5,h2:1,x2:-0.25},"Enter"],
    [{w:1.75},"Caps Lock","A","S","D","F","G","H","J","K","L",":\n;","@\n'","~\n#"],
    [{w:1.25},"Shift","|\n\\","Z","X","C","V","B","N","M","<\n,",">\n.","?\n/",{w:2.75},"Shift"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt",{a:7,w:6.25},"",{a:4,w:1.25},"AltGr",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl"]
    ```

??? Source "KLE<small>: JIS</small>"
    ```json5
    ["半角/\n全角","!\n1\n\nぬ","\"\n2\n\nふ","#\n3\nぁ\nあ","$\n4\nぅ\nう","%\n5\nぇ\nえ","&\n6\nぉ\nお","'\n7\nゃ\nや","(\n8\nゅ\nゆ",")\n9\nょ\nよ","\n0\nを\nわ","=\n-\n\nほ","~\n^\n\nへ","|\n¥\n\nー","Back Space"],
    [{w:1.5},"Tab","Q\n\n\nた","W\n\n\nて","E\n\nぃ\nい","R\n\n\nす","T\n\n\nか","Y\n\n\nん","U\n\n\nな","I\n\n\nに","O\n\n\nら","P\n\n\nせ","`\n@\n\n゛","{\n[\n「\n゜",{x:0.25,w:1.25,h:2,w2:1.5,h2:1,x2:-0.25},"Enter"],
    [{w:1.75},"Caps Lock\n英数","A\n\n\nち","S\n\n\nと","D\n\n\nし","F\n\n\nは","G\n\n\nき","H\n\n\nく","J\n\n\nま","K\n\n\nの","L\n\n\nり","+\n;\n\nれ","*\n:\n\nけ","}\n]\n」\nむ"],
    [{w:2.25},"Shift","Z\n\nっ\nつ","X\n\n\nさ","C\n\n\nそ","V\n\n\nひ","B\n\n\nこ","N\n\n\nみ","M\n\n\nも","<\n,\n、\nね",">\n.\n。\nる","?\n/\n・\nめ","_\n\\\n\nろ",{w:1.75},"Shift"],
    [{w:1.5},"Ctrl","Win",{w:1.5},"Alt",{w:1.5},"無変換",{a:7,w:2.5},"",{a:4,w:1.5},"変換","カタカナ / ひらがな","Alt","Win","Menu",{w:1.5},"Ctrl"]    
    ```

??? Source "KLE<small>: KS <i>(South Korea)</i></small>"
    ```json5
    ["~\n`","!\n1","@\n2","#\n3","$\n4","%\n5","^\n6","&\n7","*\n8","(\n9",")\n0","_\n-","+\n=","|\n₩","Back Space"],
    [{w:1.5},"Tab","Q\nㅂ\nㅃ","W\nㅈ\nㅉ","E\nㄷ\nㄸ","R\nㄱ\nㄲ","T\nㅅ\nㅆ","Y\nㅛ","U\nㅕ","I\nㅑ","O\nㅐ\nㅒ","P\nㅔ\nㅖ","{\n[","}\n]",{w:1.5,h:2,w2:2.25,h2:1,x2:-0.75,y2:1},"Enter"],
    [{w:1.75},"Caps Lock","A\nㅁ","S\nㄴ","D\nㅇ","F\nㄹ","G\nㅎ","H\nㅗ","J\nㅓ","K\nㅏ","L\nㅣ",":\n;","\"\n'"],
    [{w:2.25},"Shift","Z\nㅋ","X\nㅌ","C\nㅊ","V\nㅍ","B\nㅠ","N\nㅜ","M\nㅡ","<\n,",">\n.","?\n/",{w:2.75},"Shift"],
    [{w:1.25},"Ctrl",{w:1.25},"Win",{w:1.25},"Alt","한자",{w:4.25},"","한/영",{w:1.25},"Alt",{w:1.25},"Win",{w:1.25},"Menu",{w:1.25},"Ctrl"]
    ```

## Ortholinear layouts

An ortholinear board puts the keys in a straight grid. The rows line up with each other, with no sideways offset (row stagger). Most keys are the same size. Examples include:

- Planck: a 40% board from OLKB with 47 or 48 keys in a 4 by 12 grid.
- Preonic: a Planck with an added number row, in a 5 by 12 grid.
- *... and many more.*

This guide considers these layouts to be **out of scope**{: .text-danger}.

## Ergonomic and split layouts

Ergonomic layouts move the keys to reduce strain on the hands and wrists. A split board divides the keys into two halves, so you can put each half in line with one shoulder. Many of these boards also put the keys in straight vertical columns (columnar stagger) for "less effort" finger movement. Most add a group of keys under each thumb (a thumb cluster) making that digit more efficient. Examples include:

- ErgoDox EZ: a split board with columnar stagger and thumb clusters.
- Atreus: a small one-piece board with two angled halves of columnar keys.
- Kinesis Advantage: a one-piece board with concave key wells and thumb clusters.
- *... and many more.*

This guide considers these layouts to be **out of scope**{: .text-danger}.

<i class="asterism fas">*</i>
