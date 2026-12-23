# UI.MakeCanvasSlot

> Summary: Make a canvas slot for fixed position widget. If Size is set, then the Offsets is calculated and the SizeToContent is set to false. If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true. The widget is not anchored and will not move if the parent is resized. The Anchors is set to zero.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Contents of MakeCanvasSlot(position (100,50), Size (200,40), ZOrder 3, Alignment (0.5,0.5)) and of MakeCanvasSlot with the position only` → `offsets=(L=100.000000,T=50.000000,R=200.000000,B=40.000000) anchors=((X=0.000000,Y=0.000000)-(X=0.000000,Y=0.000000)) align=(X=0.500000,Y=0.500000) z=3 sizeToContent=false widgetSame=true | noSize: offsets=(L=1.000000,T=2.000000,R=0.000000,B=0.000000) sizeToContent=true z=0`
- Partially verified (v44.00, in the editor): `Compare: omitting Size, ?Size := (0,0), (30,40), and the contents of a canvas_slot{Widget := T} without MakeCanvasSlot` → `Size omitted: offsets=(L=10.000000,T=20.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true | ?Size (0,0): offsets=(L=10.000000,T=20.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=false | ?Size (30,40): offsets=(L=10.000000,T=20.000000,R=30.000000,B=40.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=false | canvas_slot archetype (Widget only): offsets=(L=0.000000,T=0.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true`
- Partially verified (v44.00, in the editor): `Other inputs: specify only position (0,0) with ?ZOrder and ?Alignment, specify only a negative position and omit Size (contents, also for other widget kinds)` → `?ZOrder 5 + ?Alignment (1,0), no Size: offsets=(L=0.000000,T=0.000000,R=0.000000,B=0.000000) align=(X=1.000000,Y=0.000000) z=5 sizeToContent=true | negative position (-50,-60), no Size: offsets=(L=-50.000000,T=-60.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true`

## Specification (declarations)
- `Anchors` is always (0,0)-(0,0) (in the editor). To place by screen ratio (using anchors), write `canvas_slot{...}` directly.
- Passing `?Size` makes `Offsets` (Position.X, Position.Y, Size.X, Size.Y) and `SizeToContent` `false`. Omitting it makes Right / Bottom of Offsets 0 and `SizeToContent` `true` (digest; the editor records `false` when passed and `true` when omitted).
- Even when `?Size := (0, 0)` is passed, `SizeToContent` is `false` (in the editor). "No size" and "size 0" are treated differently.
- Created directly with `canvas_slot{Widget := W}`, `SizeToContent` is `true` and Offsets are all 0 (in the editor). The same values as omitting Size in `MakeCanvasSlot`.

## Notes
- If the size is omitted, the right and bottom of Offsets become 0. In this case SizeToContent gave both a true result and a false result (the condition is unverified).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Slot(Item:widget):canvas_slot =
    # 位置とサイズを決めたスロット
    MakeCanvasSlot(Item, vector2{X := 100.0, Y := 50.0}, ?Size := vector2{X := 200.0, Y := 40.0})
```
