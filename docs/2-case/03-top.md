---
title: Top
author: silvinor
style: >-
  .w960 { width: 960px; max-width: 100%; }
  .w960 img { border-radius: 16px; }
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

# Case Top

## Part 1 - the necessary

### <i class="fas">1.</i> The frame

The top of the case frames the keys and holds the upper gaskets against the tabs on the plate. We start with the same working box that we used for the plate, so that the keys line up with the openings in the frame.

Create a new Parametric Body file and start a sketch in the XY plane. Center the 4u × 6.25u working box on the origin. Use *construction geometry* for the box.

{% dualImage "../../assets/img/2/3/ss01" "d-block mx-auto w960" %}

Draw the outside of the frame 10 mm from each side of the working box. For the openings, allow 0.5 mm clearance around the keys. The narrow bar across the frame separates the back row from the rest of the keys - remember to subtract the 0.5 mm clearance on the bar too. Include the five rounded tabs shown in the sketch. We will use these for the hidden case screws.

Use the *pad* tool and set the *direction* to *"Two sided"*. Pad the sketch 7.5 mm above the XY plane and 10 mm below it.

{% dualImage "../../assets/img/2/3/ss02" "d-block mx-auto w960 i-container" "" "i-text-br" "Pad<br><i>Direction</i> = <b>Two sided</b><br><i>l1</i> = <b>7.5mm</b><br><i>l2</i> = <b>10mm</b>" %}

The frame is now 17.5 mm high. We specifically build with an over-under pad so that the XY plane marks the top of the plate. This makes further work easier as we're working from a known reference point.

### <i class="fas">2.</i> Clearance for the plate

Turn the frame over. We need room for the plate and its gasket tabs under the front and back of the frame. We also need to clear the underside of the bar between the two openings. At this stage we will *not* account for the gasket yet.

{% dualImage "../../assets/img/2/3/ss03" "d-block mx-auto w960" %}

Create a sketch on the bottom face. Draw the recesses at the front and back to match the tabs on the plate. Take the outline around the screw tabs so that they stay attached to the frame. Include the area under the bar in the same sketch.

Use the *pocket* tool to cut 10.5 mm from the bottom face. That's 10mm from the drop we just created the pad from, plus an extra 0.5mm for clearance for the plate.

{% dualImage "../../assets/img/2/3/ss04" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>10.5mm</b>" %}

This gives us a clear pocket for the plate to fit into.

### <i class="fas">3.</i> Clearance for the bottom

The bottom of the case fits inside the top. To give it a seat, we cut a step around the inside of the frame.

{% dualImage "../../assets/img/2/3/ss05" "d-block mx-auto w960" %}

With the underside still in view, create another sketch on the bottom face. Draw the outline of the step 5 mm in from the outside of the frame. Include the lower ends of the five screw tabs in this cut.

Apply a *pocket* 4.5 mm deep.

{% dualImage "../../assets/img/2/3/ss06" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>4.5mm</b>" %}

You can now see the step along both sides of the frame. The ends of the screw tabs sit level with the step.

### <i class="fas">4.</i> The screw tabs

Turn the frame the right way up. The screw tabs still extend to the top face, where they project into the openings for the keys.

{% dualImage "../../assets/img/2/3/ss07" "d-block mx-auto w960" %}

Create a sketch on the top face. Trace the parts of the tabs that project into the openings. Use the straight edges of the openings to close each outline, then apply a *pocket* 9 mm deep.

{% dualImage "../../assets/img/2/3/ss08" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>9mm</b>" %}

The edges of both openings are now straight. Look just below them and you can still see the five tabs. The two cuts leave 4 mm of the original 17.5 mm thickness (17.5 mm − 4.5 mm − 9 mm).

### <i class="fas">5.</i> Recesses for the gaskets

Turn the frame over again. The strips of foam that form the upper gaskets sit in shallow recesses above the tabs on the plate.

{% dualImage "../../assets/img/2/3/ss09" "d-block mx-auto w960" %}

Start a sketch on the flat face of one of the recesses that we cut in step 2. Draw two rectangles at the front, one on each side of the center screw tab. At the back, draw three rectangles in the spaces between the screw tabs and the sides of the frame.

Apply a *pocket* 1.3 mm deep to all five rectangles.

{% dualImage "../../assets/img/2/3/ss10" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>1.3mm</b>" %}

There is now 1.8 mm of space for the gaskets above the plate. This includes the 0.5 mm clearance from step 2 and the 1.3 mm that we just cut.

!!! Tip "Gasket thickness"
    Gasket materials vary in thickness and in how much they compress. The gasket needs to compress enough to hold the plate in place. Use the manufacturer's specifications for the material you choose to decide how much to compress it. Use its compressed thickness to work out how much space to leave above the plate.

    For this example, we use a strip of PORON&trade; foam that is 3 mm thick before assembly. We allow for 40% compression when we screw the case together. That leaves 60% of the original thickness, so we need 1.8 mm of space above the plate (3 mm × 0.6).

### <i class="fas">6.</i> Case screws

We can now make the holes for the five screws that hold the two halves of the case together.

{% dualImage "../../assets/img/2/3/ss11" "d-block mx-auto w960" %}

Start a sketch on the top face of one of the screw tabs. In the top view, place a point at the center of the rounded end of each screw tab. The front point lies on the centerline. The two points at the back are each 1u (19.05 mm) from the centerline.

Select the *hole* tool. Set *Standard* to *ISO metric regular*, *Size* to *M2x0.4* and *Type* to *Clearance / Passthrough*. Set the depth to 5 mm.

{% dualImage "../../assets/img/2/3/ss12" "d-block mx-auto w960 i-container" "" "i-text-br" "Hole<br><i>Standard</i> = <b>ISO metric regular</b><br><i>Size</i> = <b>M2x0.4</b><br><i>Depth</i> = <b>5mm</b><br><i>Type</i> = <b>Clearance / Passthrough</b>" %}

The holes pass through the tabs.

!!! Info ""
    This this case, to make room for the screw heads, we've added a small 4 mm diameter circle around each hole on the top face of the frame to create a channel along the edge. This usually not needed, but has been added in the example to prevent the screw heads from scratching the inner surface.

## Part 2 - The finishing touches

From here we use our creative discretion to style the case.

### <i class="fas">7.</i> <i class="fas fa-palette"></i> The lower edge

To bevel the lower edge of the frame, select the four outside edges of the bottom face. Apply a 4 mm *chamfer*.

{% dualImage "../../assets/img/2/3/ss13" "d-block mx-auto w960 i-container" "" "i-text-br" "Chamfer<br><i>s</i> = <b>4mm</b>" %}

The bevel runs all the way around the frame. The step on the inside stays square.

### <i class="fas">8.</i> <i class="fas fa-palette"></i> Outside corners

We can now round the four outside corners. Select the vertical edges at the corners and apply a *fillet* with a radius of 10 mm.

{% dualImage "../../assets/img/2/3/ss14" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>10mm</b>" %}

Notice how the chamfer follows the curve around each corner.

### <i class="fas">9.</i> <i class="fas fa-palette"></i> Inside corners

Turn the frame over and look at the corners of the step that we cut in step 3. Select the four short vertical edges on the inside of the step.

{% dualImage "../../assets/img/2/3/ss15" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>2mm</b>" %}

Apply a 2 mm *fillet*. The recess for the bottom of the case now has a small radius in each corner.

### <i class="fas">10.</i> <i class="fas fa-palette"></i> Corners of the chamfer

Look at the outside of the same four corners. The chamfer still comes to a sharp point where the two sloping faces meet.

{% dualImage "../../assets/img/2/3/ss16" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>4mm</b>" %}

Select the short edges shown above and apply a 4 mm *fillet*. The bevel now curves from one side of the frame to the next.

### <i class="fas">11.</i> Screw tab corners

Where each screw tab joins the frame, there is a square corner on either side. Square corners cannot be milled, so we need to create rounding for these. Select the vertical edges at these joins and at the ends of the gasket recesses shown below.

{% dualImage "../../assets/img/2/3/ss17" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet*. Each tab now curves into the wall of the frame on both sides.

### <i class="fas">12.</i> Corners of the key openings

Next, round the corners of the two openings for the keys. Each opening has four inside corners. Remember to include the corners at both ends of the bar.

{% dualImage "../../assets/img/2/3/ss18" "d-block mx-auto w960 i-container" "" "i-text-br" "Fillet<br><i>r</i> = <b>1mm</b>" %}

Apply a 1 mm *fillet* to the eight vertical edges. This leaves a small radius in each corner of the two openings.

### <i class="fas">13.</i> <i class="fas fa-palette"></i> The front edge

We want the top of the front rail to slope down towards the typist. The *chamfer* tool gave us a 45° bevel on the lower edge. For this much shallower cut, we can draw the slope in a sketch.

{% dualImage "../../assets/img/2/3/ss19" "d-block mx-auto w960" %}

Select the right face of the frame and switch to the right view. The front of the case is on the left of the sketch. Draw a triangle along the top edge of the front rail. Set the horizontal length to 9.5 mm and the angle shown in the sketch to 173°. This gives us a slope of 7° (180° − 173°).

Use the *pocket* tool and set *Type* to *Through all*.

{% dualImage "../../assets/img/2/3/ss20" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>Type</i> = <b>Through all</b>" %}

The cut extends across the full width of the front rail. The sides and back of the frame stay at their original height.

### <i class="fas">14.</i> Relief cuts

The crossbar between the two openings spans the full width of the keys, but it is less than 4 mm wide. We make three shallow cuts along its lower edge to help keep it straight after milling.

Aluminium can have internal stresses even when the block lies flat. As we mill away the material on either side of the crossbar, we change the balance of those stresses. If the lower edge of the bar tends to shorten more than the upper edge, the bar can bow. We may only see the bend when we release the case from the clamps.

{% dualImage "../../assets/img/2/3/ss21" "d-block mx-auto w960" %}

The idea is to let the lower edge give a little at three points along the span. The cuts also make the bar less stiff, so we keep them shallow and leave the upper edge intact.

Start a sketch on the back face of the bar and switch to the rear view. Center the first cut on the vertical axis. Place the other two cuts 1u (19.05 mm) to either side. Make each cut 4 mm wide at the base and 1 mm high, with sides at 45°.

The bar is 3.7625 mm wide, so a *pocket* 4 mm deep cuts through it.

{% dualImage "../../assets/img/2/3/ss22" "d-block mx-auto w960 i-container" "" "i-text-br" "Pocket<br><i>l</i> = <b>4mm</b>" %}

From the front, you can see the three notches just above the plate. Each lines up with a gap between two keys in the back row. From above, the crossbar still looks like a single unbroken strip.

The top case is now done.

<i class="asterism fas">*</i>
