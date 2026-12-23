# UI.MakeCanvasSlot

> 要約: 位置・大きさ・ZOrder・揃え位置から canvas_slot を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeCanvasSlot(位置 (100,50), Size (200,40), ZOrder 3, Alignment (0.5,0.5)) と位置だけの MakeCanvasSlot の中身` → `offsets=(L=100.000000,T=50.000000,R=200.000000,B=40.000000) anchors=((X=0.000000,Y=0.000000)-(X=0.000000,Y=0.000000)) align=(X=0.500000,Y=0.500000) z=3 sizeToContent=false widgetSame=true | noSize: offsets=(L=1.000000,T=2.000000,R=0.000000,B=0.000000) sizeToContent=true z=0`
- 片側だけ確認（v44.00 実機）: `比べる: Size を省いた場合と ?Size := (0,0)、(30,40)、MakeCanvasSlot を使わない canvas_slot{Widget := T} の中身` → `Size omitted: offsets=(L=10.000000,T=20.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true | ?Size (0,0): offsets=(L=10.000000,T=20.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=false | ?Size (30,40): offsets=(L=10.000000,T=20.000000,R=30.000000,B=40.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=false | canvas_slot archetype (Widget only): offsets=(L=0.000000,T=0.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true`
- 片側だけ確認（v44.00 実機）: `別の入力: 位置 (0,0) と ?ZOrder・?Alignment だけを指定、負の位置だけを指定して Size を省いたときの中身（別の widget の種類でも）` → `?ZOrder 5 + ?Alignment (1,0), no Size: offsets=(L=0.000000,T=0.000000,R=0.000000,B=0.000000) align=(X=1.000000,Y=0.000000) z=5 sizeToContent=true | negative position (-50,-60), no Size: offsets=(L=-50.000000,T=-60.000000,R=0.000000,B=0.000000) align=(X=0.000000,Y=0.000000) z=0 sizeToContent=true`

## 仕様（宣言）
- `Anchors` は常に (0,0)-(0,0)（実機）。画面の比率で置く（アンカーを使う）なら `canvas_slot{...}` を直接書く。
- `?Size` を渡すと `Offsets` が (Position.X, Position.Y, Size.X, Size.Y)、`SizeToContent` が `false`。省くと Offsets の Right / Bottom が 0 で `SizeToContent` は `true`（digest。実機の記録は渡した場合の `false`、省いた場合の `true`）。
- `?Size := (0, 0)` を渡しても `SizeToContent` は `false`（実機）。「大きさなし」と「大きさ 0」は別扱い。
- `canvas_slot{Widget := W}` で直接作ると `SizeToContent` は `true`、Offsets は全部 0（実機）。`MakeCanvasSlot` で Size を省いたときと同じ値。

## 注意点
- 大きさを省くと、Offsets の右・下は 0 になる。このときの SizeToContent には true の結果と false の結果があった（条件は未検証）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Slot(Item:widget):canvas_slot =
    # 位置とサイズを決めたスロット
    MakeCanvasSlot(Item, vector2{X := 100.0, Y := 50.0}, ?Size := vector2{X := 200.0, Y := 40.0})
```
