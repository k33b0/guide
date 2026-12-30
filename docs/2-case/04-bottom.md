---
title: Bottom
author: silvinor
style: >-
  .w640 { width: 640px; max-width: 100%; }
  .w960 { width: 960px; max-width: 100%; }
  .w640 img, .w960 img { border-radius: 16px; }
  .i-container {
    font-family: var(--bs-font-monospace);
    position: relative;
    display: inline-block;
  }
  .i-container span {
    line-height: 1.1rem;
  }
  .i-text-br {
    position: absolute;
    bottom: 2rem;
    right: 4rem;
  }
  h3 i.fas { font-size: 66.6%; transform: translateY(-0.166rem); }
---

# Bottom

The bottom of the case holds the PCB and the UDB (the small daughterboard that carries the USB-C socket). It also sets the typing angle, holds up the lower gaskets and takes the threads for every screw *(in this case)*. The bottom tends to the the more complex of shapes to design as it needs to account not only for styling, but also the bulk of the technology, including USB *(and other)* receptacles, batteries *(in wireless models)*, and in most cases the most restrictive in terms of mill-ability *(i.e. deep cavities have special considerations driven by the availability of milling tooling)*.


For this example we build it in the same way as the top: we start from a working base, and the XY plane marking the top of the plate.

### <i class="fas">1.</i> The base

The base is the part of the bottom that fits into the step that we cut in the top. We start with the same working box that we used for the plate and the top.

Create a new Parametric Body file and start a sketch in the XY plane. Center the 4u × 6.25u working box on the origin. Use *construction geometry* for the box.

{% dualImage "../../assets/img/2/4/ss01" "d-block mx-auto w960" %}

Draw the outline of the base 4.5 mm from each side of the working box. The offset in the [top case](03-top.md) we built before is 5 mm from the working box, so this leaves 0.5 mm of clearance on each side.

Use the *pad* tool and set the *direction* to *"Two sided"*. Set *l1* to -5.5 mm and *l2* to 10 mm.

{% dualImage "../../assets/img/2/4/ss02" "d-block mx-auto w960 i-container" "" "i-text-br" "Pad<br><i>Direction</i> = <b>Two sided</b><br><i>l1</i> = <b>-5.5mm</b><br><i>l2</i> = <b>10mm</b>" %}

This will give us a 4.5 mm thick base, positioned 5.5 mm below the top of the plate (or the XY plane).  *(Don't confuse this with the known MX switch dimension of 5mm - that is for plate to pcb and we're not working on the PCB here.)*

The dimensions may vary in your design - the key skill here is to maintain a spacial and geometric understanding of how the parts will fit together in the final product. *(In this case the 10mm is the edge of the top case, giving us a fixed front height defined by the top case only.)*

### <i class="fas">2.</i> The wedge

This build has a 7° typing angle. The bottom of the case gives us that angle: a wedge under the base lifts the back of the keyboard.

{% dualImage "../../assets/img/2/4/ss03" "d-block mx-auto w960" %}

Select the right face of the base and switch to the right view. The front of the case is on the left of the sketch. Draw a triangle under the base. Its top edge runs along the bottom of the base. Its lower edge starts at the front corner *(here we offset by 5.5mm to account for the top case width)* and slopes down at 7° towards the back. Close the triangle with a short edge at the back, set at 90° to the slope.

Pad the sketch -85.2 mm. That is the full width of the base (19.05 mm &times; 4 + 4.5 mm &times; 2). The negative length sends the pad into the base, across to the left face.

{% dualImage "../../assets/img/2/4/ss04" "d-block mx-auto w960 i-container" "" "i-text-br" "Pad<br><i>l</i> = <b>-85.2mm</b>" %}

The underside of the case now slopes at 7°. The wedge is thin at the front and thick at the back. Because the back edge is at 90° to the slope, the back of the wedge stands upright when the keyboard sits on the desk.

!!! Info "Why two steps?"
    You may ask why we built this with 2 steps, and not just one operation. You could have - but one of the key concepts that leads to quicker post-prototype is to separate key measurements into isolated design steps. Here we're separating base size from typing angle. Should we then need to change this later we can act on that change in one place instead of needing to recalculate all the measures from scratch. This is a pragmatic approach - do what works for your way of working and thinking. Keep this is mind as you progress with your build.

### <i class="fas">3.</i> Under PCB cavity

Now we need to make space for the PCB. The PCB sits below the plate, and it needs space underneath for the switch pins and for some movement *("flex")*. We cut this space into the top of the base.

{% dualImage "../../assets/img/2/4/ss05" "d-block mx-auto w960" %}

Create a sketch on the top face of the base. Redraw your base rectangle (the keycap size box of 19.05 mm &times; 4 by 19.05 &times 6.25) as a construction geometry. At each of the five screw positions from the top, draw a 4 mm circle and take the outline of the rectangle around it. The circles keep solid material where the case screws go in. We call these the screw posts. Use the same measures we used in the top case.

Use the *pocket* tool to cut 4.75 mm down.

{% dualImage "../../assets/img/2/4/ss06" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>4.75mm</b>" %}

The floor of the cavity is now 10.25 mm below the top of the plate (5.5 mm + 4.75 mm). Take away the 1.5 mm plate, the 3.5 mm between the plate and the PCB, and the 1.6 mm PCB. That leaves 3.65 mm under the PCB. This is measurement E in [*Getting Started*](01-get-started.md), and it is comfortably inside the range of 2.9 mm to 4.0 mm. The five screw posts stand out from the walls of the cavity - these will provide us our nesting/seating position of the top case.

### <i class="fas">4.</i> Gasket posts

The seating position is however too low for our gaskets in this design, so we need to raise the hight to the surface area of the gaskets.

{% dualImage "../../assets/img/2/4/ss07" "d-block mx-auto w960" %}

Create a sketch on the top face of the base (along the raised edge). Draw rectanges in the positions where the gaskets will sit on.

Use the *pad* tool to raise the strips 2.2 mm.

{% dualImage "../../assets/img/2/4/ss08" "d-block mx-auto w960 i-container" "" "i-text-br" "Pad<br><i>l</i> = <b>2.2mm</b>" %}

The tops of the posts are now 3.3 mm below the top of the plate (5.5 mm − 2.2 mm), and the plate is 1.5 mm - giving us a 1.8mm space for the compressed gasket discussed in the top case chapter. *(The same 3 mm strip of foam therefore compresses by the same 40% above and below the tabs.)*

### <i class="fas">5.</i> UDB pocket

Next we need a nest for the UDB to be installed, and this adds some significant considerations. How high (from bottom) and deep (from the back of the case) is the USB receptacle? What angle does it present?

!!! Tip "USB port angle"
    It is best to present a USB receptacle at parallel to the table / bottom. Angled up means the cable sticks up and is more subject bumps and looks odd at some angles. Angled down means the cable's connecter shroud may bottom out or even raise the keyboard like a jack, limiting the choices of cables that can be used.

In our case we have chosen to place the UDB 3mm from the back of the case, in the center. It will also be angled at 7&deg; *(or parallel to the bottom)*.

!!! Tip "Always consider manufacturing tooling"
    The UDB pocket is narrow and deep, so before we draw it, we need to understand the constraints of the manufacturer. In our case we assume a 5-axis milling process with access to a 2mm flat end mill with long flute of 15mm.

    ![](../assets/img/2/4/mill-geometry.svg){: .d-block .mx-auto .w640 }

     *(Which is rare! 10mm flute is more common and if your manufacturer can only do that then the drawing here needs to change.)*.  Note we're limited by two constraints here: First, the bit cuts only along its flute length (LOC, length of cut), which is 15 mm here. A deeper pocket needs a longer bit or a cut from the other side. Second, the bit thicker than it's cutting surface (shank diameter), so we need to consider how much space to leave for the shank.

{% dualImage "../../assets/img/2/4/ss09" "d-block mx-auto w960" %}

Select the right face of the base and switch to the right view.

!!! Info
    We do this from the side view because drawing pockets at angles from the face is complicated and we're better of defining out angular sketches from the axis of the angle.

Draw the side profile of the pocket at the back of the case. The pocket is 17.5 mm long *(the length of the UDB + 1 mm tolerance)*. At this stage we're accounting for the installation surface of the UDB.

Use the *pocket* tool with two lengths. Measured from the right face, the cut starts 33.1 mm in and stops 52.1 mm in. This makes the pocket 19 mm wide (the width of the UDB + 1 mm tolerance). It also centers the pocket: the right face is 42.6 mm from the center, and 42.6 mm ± 9.5 mm gives 33.1 mm and 52.1 mm.

{% dualImage "../../assets/img/2/4/ss10" "d-block mx-auto w960 i-container" "" "i-text-br" "Pad<br><i>Direction</i> = <b>Two sided</b><br><i>l1</i> = <b>52.1mm</b><br><i>l2</i> = <b>-33.1mm</b>" %}

The pocket cuts through the back gasket post and goes below the floor of the cavity.

!!! Note
    ... the odd looking back side wall in this case. That is an artifact of accounting for the milling bit constraints. In this case we've done it this way to remind you that some sacrifices are needed to make manufacturing viable. In our case we'll hide this oddness with the top case - so in a fully built keyboard this cannot be seen.

### <i class="fas">6.</i> UDB components

For our example we're installing the UDB face down, so we need ample space for the components. Our exiting surface is our four screw posts. Under this the UDB needs more depth for the parts that stick out below it.

{% dualImage "../../assets/img/2/4/ss11" "d-block mx-auto w960" %}

Create a sketch on the floor of the UDB pocket. Follow the outline of existing pocket and create mounting hole positions for the UDB holes (14 mm &times; 12.5 mm apart, centered). Draw a 4 mm circle around each hole center and extend the outline around the circles, as we did for the screw posts in step 3. Round the inside corners with a 1 mm radius, the smallest radius that the 2 mm bit can cut.

Apply a *pocket* 4 mm deep. *(If your UDB is face up - then you only need 0.5-1 mm gap to ensure no shorting on the under traces.)*

{% dualImage "../../assets/img/2/4/ss12" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>4mm</b>" %}

The floor under the UDB is now 4 mm lower. The four screw posts for the UDB stay at the original height.

### <i class="fas">7.</i> USB port

The USB cable reaches the UDB through the back wall of the case.

{% dualImage "../../assets/img/2/4/ss13" "d-block mx-auto w960" %}

Turn the case around. Create a sketch on the back face and switch to the rear view. Center a slot on the USB socket of the UDB. Make it 9 mm wide and 3.3 mm high, with 1.6 mm round ends. This is a little larger than the metal shell of a USB-C plug.

Apply a *pocket* 4 mm deep. *(The wall is only 3 mm, but there is rounding on the ends so we need to pass past that. Don't use "Type = Through all" as this will extend into the rest of the case.)*

{% dualImage "../../assets/img/2/4/ss14" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>4mm</b>" %}

The slot goes through the back wall and into the UDB pocket.

### <i class="fas">8.</i> USB shroud

3mm is too deep for some USB cable connectors (the metal end of the plug), so we'll want the wall as thin as we can manufacture it (in our case 1 mm). Also, we need to consider the plastic *(or metal)* grip around a USB-C plug, so for this we'll create a generous recess around the slot to let the plug go in without the plug grip being a blocker.

{% dualImage "../../assets/img/2/4/ss15" "d-block mx-auto w960" %}

Create another sketch on the back face. Trace the USB receptacle pocket and draw a shape 16 mm wide, centered on the slot, with 3.5 mm round corners at the top. Run its sides down to the lower edge of the back face - or don't; this is a design choice.

Apply a *pocket* 1.5 mm deep. *(Why 1.5 mm, we've been assuming 3 mm and 1 mm.  The 3mm is from the end of the UDB, then there is a 0.5 mm tolerance gap, so our wall is only 2.5 mm thick.)*

{% dualImage "../../assets/img/2/4/ss16" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>1.5mm</b>" %}

### <i class="fas">9.</i> <i class="fas fa-palette"></i> Embellishment

This step is a matter of style. We can do it here, we can do this later in the process, or it could be part of the process. Obviously "style" is pragmatic, and decisions here are as varied as designers are.  For this case we'll create a simple geometric shape that will also double as a finger grip slot to help pick up the keyboard.

Each grip is a *subtractive loft*: FreeCAD cuts away the shape that blends two or more sketches into a complex geometric shape.

{% dualImage "../../assets/img/2/4/ss17" "d-block mx-auto w960" %}

Select the left face of the case and switch to the left view. Draw the first profile of the grip. Its top edge is 10 mm below the top of the plate *(or same height as the top case bottom)*. The edge runs 29.7656 mm *(19.05 * 6.25 / 4 ... an arbitrary figure, we're just illustrating the concepts of lofting)* to each side of the center, which is half the height of the working box in total. Both ends slope down at 120° to the underside of the wedge.

{% dualImage "../../assets/img/2/4/ss18" "d-block mx-auto w960" %}

Create the second sketch on the underside and switch to the bottom view. Draw a trapezoid with its long side on the left edge of the case, where the first profile meets the underside. Put its short side 19.05 mm *(1u, also arbitrary)* in from the edge. Set the two sloped sides at 60° to the edge.

Select both sketches and apply a *subtractive loft*. Do the same again for the right side of the case.

{% dualImage "../../assets/img/2/4/ss19" "d-block mx-auto w960 i-container" "" "i-text-br" "Subtractive Loft" %}

What we're aiming for is a uniqueness in the board beyond the standard bock and wedge shape. Styling is about either personal tastes and wants, or sell-ability. *(Seldom both.)*

### <i class="fas">10.</i> UDB Cable Cavity

Next we'll address the UDB cable and make a simple slot for it so that it's cable does not interfear with the switches.

{% dualImage "../../assets/img/2/4/ss20" "d-block mx-auto w960" %}

Turn the case the right way up and create a sketch on the floor of the cavity. Draw a half circle on the centerline, in front of the UDB pocket. Put its center 42.8625 mm (2.25u) behind the center of the case. Draw a 9.525 mm (0.5u) square 19.05 mm (1u) to the left of the centerline. Join the square to the half circle with a channel 2.5 mm wide.

Apply a *pocket* 3.712 mm <sup>*</sup> deep.

{% dualImage "../../assets/img/2/4/ss21" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>3.712mm</b><sup>*</sup>" %}

<small><i>*</i> = measured from prior pocket height.</small>

There is now a path for the cable from the front of the UDB pocket, along the channel, to the square that takes up the slack of the JST connector.

### <i class="fas">11.</i> UDB Connector Cavity

Since our UDB is face down we need little more depth on the entry side JST connector.

{% dualImage "../../assets/img/2/4/ss22" "d-block mx-auto w960" %}

Create another sketch on the floor of the cavity. Draw a half circle, with its center 42.8625 mm behind the center of the case.

Apply a *pocket* 3.914 mm <sup>*</sup> deep.

{% dualImage "../../assets/img/2/4/ss23" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>3.914mm</b><sup>*</sup>" %}

<small><i>*</i> = measured from prior pocket height.</small>

The half circle in front of the UDB is now deeper than the rest of the cable path.

### <i class="fas">12.</i> Problem corners

In step 14, we round the ends of the gasket posts with a fillet of 1.95 mm radius. The *fillet* tool is however absolute, and in some cases we don't want to fillet the entire length of the edge. In these cases we need to simulate a fillet with rounded pockets of the desired depth. For this we draw these two corners in a sketch and cut them with a pocket.

{% dualImage "../../assets/img/2/4/ss24" "d-block mx-auto w960" %}

Create a sketch on the top face of the back gasket post. At the two corners beside the UDB pocket, draw the area outside a 1.95 mm arc. Use external geometry from the edges of the post to place each arc.

Apply a *pocket* 2.879 mm <sup>*</sup> deep.

{% dualImage "../../assets/img/2/4/ss25" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>2.879mm</b><sup>*</sup>" %}

<small><i>*</i> = measured from gasket post height.</small>

The two posts beside the UDB pocket now have round corners. They have the same radius as the corners that we round in step 14.

### <i class="fas">13.</i> Outer trim

The step in the top has a 2 mm fillet in each corner (step 9 of the top). The base must fit into this step. Select the four vertical edges at the outside corners of the base.

{% dualImage "../../assets/img/2/4/ss26" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>2mm</b>" %}

Apply a 2 mm *fillet*. The corners of the base now follow the corners of the step.

### <i class="fas">14.</i> Gasket trim

The gasket posts fit into recesses in the top, and those recesses have round inside corners. The posts need round ends to fit. Select the vertical edges at the ends of the gasket posts.

{% dualImage "../../assets/img/2/4/ss27" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1.95mm</b>" %}

Apply a 1.95 mm *fillet*. The ends of the posts are now almost fully round.

### <i class="fas">15.</i> Inner trim

Milling bits cannot cut the square inside vertical corners - so we need to round these. Select the four vertical edges in the corners of the cavity.

{% dualImage "../../assets/img/2/4/ss28" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1.5mm</b>" %}

Apply a 1.5 mm *fillet*.

### <i class="fas">16.</i> Posts trim

Each screw post meets the wall of the cavity in two square inside corners and have the same vertical corner constraint as above. We fillet these by selecting the ten vertical edges where the five screw posts join the walls.

{% dualImage "../../assets/img/2/4/ss29" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet*.

### <i class="fas">17.</i> UDB trim

Where the UDB pocket cuts through the back gasket post, it leaves two square inside corners. Select these two vertical edges.

{% dualImage "../../assets/img/2/4/ss30" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet*.

### <i class="fas">18.</i> Outside trim

Turn the case over. Sharp edges on the underside can mark the desk, and they are not comfortable to hold. Select all the edges of the bottom face, including the edges of the two finger grips.

{% dualImage "../../assets/img/2/4/ss31" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet*.

### <i class="fas">19.</i> Cable trim

Turn the case the right way up. The cable path from step 10 still has square inside corners. Select the vertical edges in the corners of the square and of the channel.

{% dualImage "../../assets/img/2/4/ss32" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet*.

### <i class="fas">20.</i> USB port trim

Turn the case so that you can see the back. Select the edge around the recess that we cut in step 8.

{% dualImage "../../assets/img/2/4/ss33" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>0.75mm</b>" %}

Apply a 0.75 mm *fillet*.

### <i class="fas">21.</i> USB shroud trim

Last, select the edge around the USB slot that we cut in step 7.

{% dualImage "../../assets/img/2/4/ss34" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>l</i> = <b>0.333mm</b>" %}

Apply a 0.333 mm *fillet*.

### <i class="fas">22.</i> Mounting holes

The five case screws come in from above. They go through the tabs on the top and into the screw posts on the bottom. Aluminium holds a thread well, so we cut the threads directly into the posts.

{% dualImage "../../assets/img/2/4/ss35" "d-block mx-auto w960" %}

Start a sketch on the top face of one of the screw posts. In the top view, place a point at the center of each post, in the same places as the holes in the top. The two points at the back are each 1u (19.05 mm) from the centerline. The two points on the sides are 21.4313 mm in front of the center. The front point lies on the centerline.

Select the *hole* tool. Set *Standard* to *ISO metric regular*, *Size* to *M2x0.4* and *Type* to *Threaded*. Set the depth to 4.5 mm.

{% dualImage "../../assets/img/2/4/ss36" "d-block mx-auto w960 i-container" "" "i-text-br" "Hole<br><i>Standard</i> = <b>ISO metric regular</b><br><i>Size</i> = <b>M2x0.4</b><br><i>Depth</i> = <b>4.5mm</b><br><i>Type</i> = <b>Threaded</b>" %}

Each of the five screw posts now has a threaded hole for an M2 screw.

### <i class="fas">23.</i> UDB holes

Four more M2 screws hold the UDB down on the posts from step 6.

{% dualImage "../../assets/img/2/4/ss37" "d-block mx-auto w960" %}

Start a sketch on the top face of one of the UDB posts. Place a point at the center of each post. The points are 14 mm apart across the case and 12.5 mm apart from front to back.

Use the *hole* tool with the same settings as in step 22.

{% dualImage "../../assets/img/2/4/ss38" "d-block mx-auto w960 i-container" "" "i-text-br" "Hole<br><i>Standard</i> = <b>ISO metric regular</b><br><i>Size</i> = <b>M2x0.4</b><br><i>Depth</i> = <b>4.5mm</b><br><i>Type</i> = <b>Threaded</b>" %}

The UDB can now be screwed down into its pocket.

The bottom case is now done.

<i class="asterism fas">*</i>
