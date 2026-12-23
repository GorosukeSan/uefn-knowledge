# UMG button and image looks (transparent buttons, texture fit, 9-slice)

> Summary: Constraints and standard techniques for making "image-only buttons", "buttons with any text color", "textures fitted to a frame", "round icons" and "9-slice" in UEFN UMG. In v42-era live-session records, only `UEFN_Button_Loud` can be a button's parent (there is no record of checking in v43.12), text color is decided with a transparent button plus a TextBlock underneath, `texture_block` has no opacity API, and so on.
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item)

## Problem / Background
- The classes you can inherit as a button's parent are limited.
- A button's text color is fixed by the font material and cannot be changed from outside.
- Textures supplied by others have large transparent margins and look small if pasted as is.

## Solution

### 1. Button parent class constraints (Partially verified: v42-era live-session records)
- In v42-era live-session records, the only button you can specify as the parent in `CreateWidgetBlueprint` is `UEFN_Button_Loud` (there is no record of checking in v43.12). `UEFNButtonBase` / `CommonButtonBase` / `UEFN_Button_Stylable` are "not permitted".
- Custom Button (`UIFrameworkCustomButtonWidget`) is not a UserWidget, so it cannot be inherited. Place it inside a WBP and use it.
- Adding a child widget to a child WBP of Loud replaces the parent's tree, and the parent BP's processing warns. **For a Loud inheritance, do not add widgets; change only the class defaults (text = "", backgroundMaterial, borderMaterial).**

### 2. A transparent button + an image / TextBlock layered underneath
- Duplicate Loud and make a "transparent button" with the background / border materials set to a transparent MI (Tint A = 0).
- Put the transparent button at the top of an Overlay with Fill, and lay a background Image and a TextBlock (HitTestInvisible) beneath it. The text color can be decided freely on the TextBlock side.
- Attach the visibility-switching binding not only to the button but also to the Visibility of the background and text.
- `ReplaceWidgetWithTemplate` from Loud to a Loud-derived class can replace while keeping the name, slot, view events, bindings and DesiredFocusWidget references ([UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)). Replacing with a Custom Button requires rebuilding the wiring and is costly.

### 3. Swapping images
- Bind a texture-type Verse field -> `MVVMK2Node_MakeBrushFromSoftTexture` -> Image.Brush (no pin input needed).
- Binding a texture directly to a button's BackgroundMaterial is impossible because of a type mismatch (Partially verified: v42-era live-session records).

### 4. Cropping transparent margins and color
- Measure the opaque region (export to PNG and measure), and cut out just the frame part with the Image brush's `uVRegion`.
- For a texture that is semi-transparent black inside, set `colorAndOpacity` back to white (multiplying by a dark color also darkens the frame).

### 5. A UI material for texture fit
- Material domain `MD_UI`, a Translucent parent material with `UV' = (UV - 0.5 - Offset) / Scale + 0.5`, masking outside 0 to 1.
- If you get the target aspect ratio inside the material from `|DDY(V)| / |DDX(U)|`, it follows the Widget size automatically (it breaks if the Widget is rotated).
- Pass the texture's width and height and the "inner size" (the size of the picture excluding margins cut out by alpha, and its center offset) as parameters, and switch between Contain and Cover.
- Traps: the ComponentMask default is both RG and does not make a one-axis mask / subtract the offset before scaling / `CaptureAssetImage` right after creation shows transparent because shaders are not compiled / Verse's `color` has no A (opacity is a separate parameter).

### 6. Round icons and diagonal bands
- A round-cropped icon: with a UI-domain Translucent material, by distance from the UV center, outside = transparent, edge = white, inside = icon. Put Icon (texture) and HasIcon into a material instance generated from Verse and pass it to `material_block.SetImage`. The icon comes from `icon_component.Icon` of the entity (and its descendants).
- A diagonal band uses the Image's shear (for example -12); italic-style text uses the TextBlock's skewAmount.

### 7. `texture_block` has no API to change opacity in the v43.12 digest -> a 3-stage fade (digest declarations)
- In the v43.12 digest, only `SetTint` / `SetImage` / `SetDesiredSize` / `SetTiling` are available on `texture_block`. If you "fade out" an image with a black background by lightening its color, the image's background stays black and only the outside of the image shows the scene below first.
- Countermeasure: use 3 stages: keep the full-screen black plate (`color_block`) opaque and remove the text first -> hide the image -> fade the plate uniformly across the whole screen over the remaining time. Show the image at its original aspect ratio (stretching to 1600x400 squashed it).

### 8. Dimensions for 9-slice (Box drawing) (Partially verified: read back with the values from the source)
- Margin is a ratio from 0 to 1. A dialog outer frame of 512x512 uses Margin 0.45 x 4 (230 px fixed left, right, top and bottom); a button frame of 512x128 uses Margin 0.46 / 0 / 0.46 / 0 (stretches only horizontally, height fixed; for art with Top / Bottom = 0, match the display height to the original Y).
- If you line up art with transparent margins of 46 px left and right and 19 px top and bottom as is, the transparent parts overlap and you press the neighboring button -> set the transparent button's slot margin to 46 / 19 / 46 / 19 so that only the visible part is pressable, and close the gap to the neighbor with negative margins. Place a supplementary band as a separate Image fixed directly under the Panel (above the frame, below the text).
- For an example where the frame is drawn larger in a session, see 6 in [UMGHitTestAndLayout](UMGHitTestAndLayout.md).

### 9. Get the icon of a player's character from Verse (Unverified: public information from around v40.00)
- Search from `GetEntity[]` of a `fort_character` with `FindDescendantComponents(icon_component)` and read `Icon` (a texture) to get that player's character icon. With several players, each got their own icon.
- Pass it to a texture field of a WBP to build an "icon + name" list (see [UMGVerseFieldBinding](UMGVerseFieldBinding.md), section 12). If the player holds items, their `icon_component` may be found too, so check which entity each one belongs to (inference).

## Anti-patterns
- Adding a child widget to a Loud-inheriting WBP.
- Hunting through parent classes to change the button text color (make the text a separate TextBlock).
- Pasting a texture with transparent margins into an Image as is and adjusting by size.

## Related
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
