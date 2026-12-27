---
title: Plate
style: >-
  .w960, .w960, .w640, .w320 { max-width: 100%; border-radius: 10px; }
  .w960 { width: 960px; }
  .w640 { width: 640px; }
  .w320 { width: 320px; }
  .w32 { width: 32px; }
  .highlight .err {
    border: none !important;
  }
---

# Plate

Start with the plate, because the rest of the case takes its sizes from it. Your PCB already fixes the position of every switch, and the plate must match it. The plate then sets the opening in the top, the space inside the case and the position of the mounting points. If you start with the case instead, a small change to the plate can force you to draw the case again.

The plate is also the cheapest part to test. It is flat, so you can 3D print or laser cut a copy. Make sure that it fits your switches and PCB before you pay for a machined case.

!!! Tip "Center the sketch"
    Put the horizontal and vertical center of the plate on the sketch origin. If you change a dimension later, both sides then move by the same amount.

These are the steps that we used to make the example in this guide:

## <i class="fas">1</i>. Plate shape

We start with a new Parametric Body file, and then create a new sketch in the XY plane.

Most sketches in this guide start with a working box: a rectangle that shows the area that the switches fill. Draw it with *construction geometry*, a FreeCAD feature for lines that guide the sketch but do not become part of the solid. You can align and constrain other shapes to these lines, but FreeCAD ignores them when you pad or pocket the sketch.

You measure this box in key units. One unit (1u) is 19.05 mm (0.75 in), the distance between the centers of two keys. For the example case, the box is 4u wide and 6.25u high. Draw a construction rectangle that is centered on the origin, then set its size:

- **Width:** 4 × 19.05 mm = 76.2 mm (3.0 in)
- **Height:** 6.25 × 19.05 mm = 119.0625 mm (4.6875 in). FreeCAD rounds this to three decimal places and shows 119.062 mm (4.688 in).

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss01-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss01-w.jpg" class="w640">
</picture>

Next, draw the tabs that hold the gaskets, because this design uses a gasket mount. Also leave space for the UDB module, which sits at the back of the case, in the center.

!!! Tip "Keep control of constraints"
    Put your dimensions on one side of the sketch. Then use constraints such as *Equal* and *Symmetric* to make the other side follow them. When you need to change a size, you know where to look, and the change applies to the whole sketch.

!!! Tip "Fillet early, or late"
    If your shape needs fillets (rounded corners), add them early, in the sketch, or wait until the whole body is complete.

!!! Tip "Draw construction geometry first"
    Draw the layout with construction geometry first. If you need a whole line in the final shape, toggle that line to *defining geometry* (lines that become part of the solid). If you need only part of a line, draw a new defining line over that part. Do not draw a defining line over the full length of a construction line, as selecting them will be problematic.

Once the base shape is defined we can create the body using the Pad function. For the plate we'll create a pad with the length of -1.5 mm (extruding downwards).

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss02-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss02-w.jpg" class="w640">
</picture>

## <i class="fas">2</i>. Layout import

The plate has no switch cutouts yet. This is intentional. You can build the plate shape and the cutouts in a single sketch. Sometimes that makes sense, for example with a plate file from a vendor.

In this guide, we keep the plate shape and the switch cutouts separate, because FreeCAD needs more time to compute a more complex sketch. A single switch cutout contains at least 8 elements and 8 constraints. On a 60% board, that is more than 1100 computations, since stabilizers add more shapes. For larger boards this can make for a frustrating wait between each action on the app.

If you compute the plate only once, this is not a problem. But if you change the plate shape later, the Recompute function will slow you down. It must recompute the whole design stack against a base shape with many complex cuts. A simple base shape recomputes faster. The same principle applies to other changes to the plate surface, for example posting-screw holes.

With the base shape done, you can add the switch cutouts. There are three ways to do this:

1. Draw each cutout by hand in a new sketch.
2. Import a DXF file from a plate generator into the design.
3. Use a FreeCAD plugin to generate the sketch.

In this guide, we use the DXF import method.

### 2.2. DXF Import

A DXF (Drawing Exchange Format) file is a 2D vector drawing. Autodesk created the format for AutoCAD in 1982 and publishes its specification, so most CAD apps can import it, FreeCAD included.

To get the DXF file, we use ai03's plate generator, at [kbplate.ai03.com](https://kbplate.ai03.com/) or at a [mirror](https://c1k.it/yakb) site. The plate generator needs the raw data of a KLE layout. KLE (Keyboard Layout Editor) is a web app for drawing keyboard layouts. It is at [keyboard-layout-editor.com](https://keyboard-layout-editor.com).

#### KLE output

Start in KLE, and lay out the keys as they will sit on the board.

Our keypad has some layout options. The *addition*, *enter* and *insert* keys can each be one 2U key or two 1U keys. For each option, add all of its keys to the layout. Then move the keys to their correct positions.

!!! Tip "Start with an exploded layout"
    In the final layout, overlapping keys hide each other, so you cannot see every key. First, place all the keys apart from each other (an exploded layout). When all the keys are in, move them to their correct positions.
    
    ![](../assets/img/2/2/kle-example.png){: .darken}

    <!--
    ```json5
    [{a:7},"","","","",{x:2},"","","",""],
    [{y:0.25},"","","","",{x:2},"","","",""],
    ["","","","",{fa:[9],h:2},"←",{x:1},"","","","",{x:-1,h:2},""],
    [{y:-0.5,x:5,d:true},"<i class='fa fa-arrow-circle-right'></i>"],
    [{y:-0.5},"","","","",{x:2},"","","",""],
    ["","","","",{h:2},"←",{x:1},"","","","",{x:-1,h:2},""],
    ["","","","",{x:2},"",{x:-1,w:2},"",{x:-1},"","",""],
    [{w:2},"↑"]
    ```
    -->

!!! Tip "No fluff"
    You do not need to add colors or legends to the keys. The plate generator ignores them.

Copy the <tt>json5</tt> content from the "<i class="fa fa-code"></i> Raw data" tab.

```json5
[{a:7},"","","",""],
[{y:0.25},"","","",""],
["","","",{h:2},"",{x:-1},""],
["","","",""],
["","","",{h:2},"",{x:-1},""],
[{w:2,_rs:180},"",{x:-2},"","","",""]
```

#### Plate Generator output

Paste the raw data into the plate generator. Some keys need their stabilizer rotated by 180 degrees. Examples are the space bar and any key with its stabilizer wire next to the board edge. In our keypad, this is the 2U *insert* key. To rotate a stabilizer, add `_rs:180` to the options of that key.

Then generate the DXF file. You can also download the [DXF file for this example](../download/plate-gen-ai03.dxf).

![](../assets/img/2/2/kle-example.svg){: .d-block .mx-auto}

#### Import DXF

Next, import the DXF file into FreeCAD. Use a new, separate document for the import ("File" -> "New Document"). In the new document, select "File" -> "Import..." and select the DXF file from the plate generator.

The DXF Import dialog opens and asks how to import the file (*Import as*). In this example, we select "Fused Part shapes (fastest)", because we need only the dimensions of the cutouts.

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/is1-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/is1-w.jpg" class="w640">
</picture>

The import has two problems. First, the import is a "draft layer", but we need a *sketch*. Second, the import puts the top-left corner of the plate drawing at the origin, but we need the center of the plate at the origin.

Fix the position first. Move the layer so that the center of the plate is at the origin. To find the center, measure the width and the height of the plate with the measure tool.
<picture class="w32">
  <source srcset="../../assets/img/2/2/btn-mes-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/btn-mes-w.jpg" class="w32">
</picture>
In this example, the width is 76.200 mm (3.0 in) and the height is 119.062 mm (4.688 in).

We then use these measurements to change the position of the draft by halving the dimensions.

<picture class="d-block mx-auto w320">
  <source srcset="../../assets/img/2/2/draft-position-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/draft-position-w.jpg" class="w320">
</picture>

Next we use the *Draft to Sketch* tool
<picture class="w32">
  <source srcset="../../assets/img/2/2/btn-d2s-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/btn-d2s-w.jpg" class="w32">
</picture>
to make the sketch.

Open the sketch, because we're not done yet.

The *draft to sketch* process converts the drawing to elements that are constrained with *coincidents* and *vertical-* & *horizontal-* constraints. We'll need to delete all of these from the *Constraints* section of the *Tasks* pane. Then select all the elements in the *Elements* pane, right click (option click), and select *Block Constraint*.

Since we'll use this sketch to define a *pocket* (cut) in the plate file we need to make sure there are no overlapping elements in the sketch (this is especially present when you've defined overlapping switch position options). We also don't need the outline frame, since we already have the shape of the plate.

To fix this we will select all the unwanted and overlapping elements (*lines* and *arcs*) and toggle them to construction geometries. Then place new lines and arcs that define the combined shapes that your plate will need to host the switch options. (This is also a good time to round off any sharp edges.) Remember that lines cannot overlap, so if they do, it is better to mark the overlapping lines as construction geometries and redraw the combined line. Any line overlaps will result in *"line not closed"* errors later. You should at the end of this have a sketch that defines your switch cut outs.

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/is2-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/is2-w.jpg" class="w640">
</picture>

#### Copy the sketch

Select the sketch *object pick* list and copy the sketch to the clipboard. Then open the file with the parametric plate body, and paste the sketch there.

### <i class="fas">3</i>. Switch cutouts

Once we have the cutouts sketch we can progress with the plate design.

First, attach the sketch to a surface. For this use the *Attachment support* setting, and select the top face of the plate. The sketch owner also needs to be the last object on the tree, so drag the new sketch onto the pad.

<picture class="d-block mx-auto w320">
  <source srcset="../../assets/img/2/2/sketch-owner-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/sketch-owner-w.jpg" class="w640">
</picture>

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss03-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss03-w.jpg" class="w640">
</picture>

From there you can use the *pocket* tool to perform the switch cuts to the plate.

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss04-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss04-w.jpg" class="w640">
</picture>

### <i class="fas">4</i>. Tiding up

**Additional geometries.** From here we can add additional geometries you may want for the design. For this example we'll add some standoff screw positions (at 2.4mm diameter for a M2 screw clearance), and a 0.75 mm *chamfer*.  We do this with another sketch, and apply a new *pocket* to that, them apply the chamfer.

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss05-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss05-w.jpg" class="w640">
</picture>

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss06-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss06-w.jpg" class="w640">
</picture>

**Installation niceties.** You can also implement geometries that make installation easier or neater - for example here we can create counter-sunk drilling for the screws used in the standoffs (because raised screws may interfere with the switches).

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss07-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss07-w.jpg" class="w640">
</picture>

**A touch of professionalism.** You should also consider geometries that add a touch of class - including rounding hard corners, adding branding and signature (logos, product names, etc.) geometries.

<picture class="d-block mx-auto w640">
  <source srcset="../../assets/img/2/2/ss08-b.jpg" media="(prefers-color-scheme: dark)">
  <img src="../../assets/img/2/2/ss08-w.jpg" class="w640">
</picture>

On completion of these operations you will have a finished plate and can export it to a format that the plate cutter requires.

<i class="asterism fas">*</i>
