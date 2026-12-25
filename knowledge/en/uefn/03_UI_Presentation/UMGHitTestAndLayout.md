# Why UMG cannot be pressed, drifts or blurs

> Summary: A collection of causes for "the look is correct but the button cannot be pressed", "it drifts on tall devices", "enlarged text is blurry" and "Verse events do not arrive" in UMG. Covers layers that steal clicks (ZOrder, Visible Images), the parent of anchors, render scale, StackBox margins and event-name spelling.
> Applies to: UEFN v43.12

## Problem / Background
- A layer with a larger ZOrder can come in front and steal clicks (1 to 3 below).
- A Visible Image receives clicks even if you only meant it to draw.

## Solution

### 1. Among CanvasPanel children with the same ZOrder, "later children are in front". A decorative frame or background covers the button
- If you add a background or frame image (Visible) as a later child of the panel and both have ZOrder 0, the frame is drawn over the button, and because it is Visible it also steals the clicks. Raise the panel slot's `zOrder` (you can also make the frame HitTestInvisible).
- Do not use `MoveWidget` (reordering): the slot is rebuilt and its position and size may be lost. `SizeBox` width settings and `Spacer` are sometimes rejected by class restrictions or the MCP allow list, so make the width with a transparent Image.
- A frame Image (`Draw As Box`) has Visibility Visible by default. Placed full-screen as the last child of RootCanvas, it covers the buttons along with the panel.

### 2. Overhanging frames, overlapping tiers and arrow pictures steal clicks
- When a card's frame image overhangs top and bottom, the frame of a lower-row card covers the band under the upper-row button and steals its clicks. If the frame's Visibility is switched Visible / Collapsed with a Bool binding, it has hit testing the whole time it is shown. Set the card (CanvasPanel) to ClipToBounds to cut the overlap, or make the frame HitTestInvisible.
- If an arrow picture is above the button (later in child order) it does not reach the button. Move the button above.
- `SelfHitTestInvisible` does not affect children. When a timer area at the top right may block touches for camera control, wrap it in an Overlay with `WrapWidgets` and make it HitTestInvisible. Right after wrapping, the inner OverlaySlot is aligned top-left, so set it back to Fill.
- A Collapsed parent hides its children. A CustomButton is invisible if the Image inside is Collapsed. When a button does not appear, check the Visibility of the parent CanvasPanel and the Image inside.

### 3. Design layers with ZOrder bands
- A large background image can steal clicks even from a distant button through a ZOrder inversion. For example, if a card background (256x512, ZOrder 1) extends to near the bottom edge of the panel, it comes in front of the close button there (ZOrder 0). Raising the close button's ZOrder fixes it.
- Decide the menu layers with ZOrder bands (1 to 40), set overlays such as a dimming curtain to 100, and state clearly that "parts at 100 or above appear above the curtain". When a title or tab comes out in front of the curtain and stays bright, check ZOrder too.
- Showing a full-screen curtain image through a bool -> Visibility binding makes it Visible (it receives clicks). The enum argument `HitTestInvisible` cannot be written through MCP, so wrap it in a zero-size CanvasPanel, bind the wrapper's Visibility, and fix the image at HitTestInvisible (4 in [UMG Verse fields and View Binding](UMGVerseFieldBinding.md)). Make the wrapper HitTestInvisible too.

### 4. Drift on tall devices (iPad and so on) -> align parents and anchors
- If the menu frame is center-anchored while only labels, tabs and the pager are top-edge (Y=0) anchored, on a screen taller than 1080 units (an iPad of about 2263x1560 units) they drift 240 units upward. If parts in the HUD have different parents ("a 1920x1080 box placed at screen center", "a 1920x1080 box placed at the screen top" or "full screen"), they line up only when H=1080.
- How to find the cause (reusable): from a screenshot, derive px per unit from the pixel count of a part of known size and work back to the full-screen unit count -> compute each part's predicted position with that value and confirm the cause by whether it matches the measured values.
- Fix: unify the kind of parent box (make a full-screen CanvasPanel the common parent, with bottom-edge and center bases). Give all parts placed inside one frame the same parent and anchor.

### 5. Enlarging with RenderTransform Scale blurs text on mobile
- Render scale draws text at its original size and then stretches it as a picture. If you raise the font size and field size and rewrite to Scale 1.0, it is drawn at that size.
- For an arrow flipped left-right with a negative Scale X, when the material reads the picture with TextureCoordinate, flip the whole picture with the Brush's Mirroring (swapping vertex UVs). A part with no margin around the image (a bracket and so on) is cut at the edge when Scale exceeds 1.

### 6. A `Draw As Box` (9-slice) frame was drawn larger in a session than in the designer
- A `Draw As Box` frame can be drawn larger in a session even though it matches the mockup in the editor designer. In v43.12, the non-stretching parts were drawn at about 1.49x and the outer frame at 1.67x horizontally and 1.02x vertically, overlapping neighboring parts. The factor differs per part, so measure pixels in a screenshot and compare.
- To avoid relying on 9-slice, replace the frame with a CanvasPanel of 8 Images, four corners plus four sides (`Draw As Image`, UV 0 to 0.48 / 0.52 to 1 and so on). With the CanvasPanel anchored to fill and the margins made negative, you can place the frame sticking out to the outside.

### 7. A StackBox adds a slot's margin (negative padding too) to its own width unless the child is Collapsed
- Cause of "digits drift off center when there is only one digit": the ones-place Overlay itself stays shown and only the images inside are all Collapsed, so the slot's padding.left = -70 remains in the box width. An Overlay does not count Collapsed children toward its size, so if you move the margin from "the Overlay's slot" to "the slot of each image inside", the width becomes 0 when the ones place is empty and the -70 stops taking effect. This needs only moving the margin in the WBP, with no extra Verse Visible switching.

### 8. Verse events do not arrive: a different WBP whose name differs only in letter case
- If event names that differ only in letter case (such as `OKEvent` and `OkEvent`) exist in different WBPs, a button press may stop reaching Verse. Renaming one of them makes it arrive again. UE names (FName) are case-insensitive.
- Build and editor both pass, and an unrelated-looking change (adding another screen) triggers it. When a press does not reach Verse, **search the digest's event names for duplicates ignoring case.** Do not spend time first suspecting an Image stealing clicks (1 to 3).

### 9. In a hidden (Collapsed) widget the reset animation may not take effect and the value may not return
- See 5 in [Playing UMG animations from Verse](UMGAnimationTrigger.md).

### 10. Layout basics: parent class, anchors, Overlay, Stack Box
- The parent of a WBP is Modal Dialog Variant when it is shown by a Pop-Up Dialog device and User Widget otherwise. The button functions of the Modal Dialog Variant work only with the Pop-Up Dialog device (official documentation). A wrong choice can be fixed with "File, Reparent Blueprint".
- Alignment is the widget's pivot. X = 1.0, Y = 0.5 makes the middle of the right edge the reference point. Combined with "Size To Content", the right edge stays fixed as text grows (right alignment).
- Overlay stacks children (later children are in front, as in section 1). Position is set on the child: choose the reference edge with horizontal and vertical alignment and move away from it with padding. "Fill" stretches to the parent, and padding shrinks it inward. For a text background, do not compute the size from the character count; stack the background and the text in an Overlay.
- Stack Box lines children up, in the direction set by the parent's Orientation. Setting a child's size to "Fill" fills the remaining width, and the adjacent number is the ratio used to share it (Verse's `stack_box_slot.Distribution` is also a ratio; unset means the widget's own size; v44.00 digest).

## Anti-patterns
- Placing a frame or background Image full-screen as the last child while it is still Visible.
- Making the Visibility of decoration placed in front of a button a bool binding.
- Mixing top-anchored and center-anchored parts inside the same frame.
- Enlarging with RenderTransform Scale.
- Creating event names that differ only in letter case in another WBP.

## Related
- [UMG Verse fields and View Binding](UMGVerseFieldBinding.md)
- [Playing UMG animations from Verse](UMGAnimationTrigger.md)
- [UMG button and image looks](UMGButtonAndImageTechniques.md)
- [Layered display and visibility switching](WidgetLayeringAndVisibility.md)
