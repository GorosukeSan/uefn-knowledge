# UI.MakeCanvasSlot
> 要約: 左上からの位置と大きさを渡して、`canvas`に置くための`canvas_slot`を作る関数です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
作られる`canvas_slot`のアンカーは、いつも左上の(0, 0)です。左上から何pxと決めて置く物や、マス目のように計算で並べる物に向いています。

画面の中央や右下に寄せたい場合は、この関数では作れません。[canvas_slot](../canvas_slot/README.md)を直接書いて、`Anchors`を指定してください。

## 使い方
`Size`を渡すかどうかで、大きさの決まり方が変わります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 左上に、背景と文字を重ねた札を作る。呼ぶ側は player_ui.AddWidget に渡す
MakeNameTag(NameText:message):canvas =
    Backdrop := color_block{DefaultColor := NamedColors.Black}
    Label := text_block{DefaultText := NameText, DefaultTextColor := NamedColors.White}
    BackdropSlot := MakeCanvasSlot(Backdrop, vector2{X := 40.0, Y := 40.0}, ?Size := vector2{X := 320.0, Y := 56.0})
    # 左端はそろえ、縦は背景の中央に合わせる
    LabelSlot := MakeCanvasSlot(Label, vector2{X := 56.0, Y := 68.0}, ?ZOrder := 1, ?Alignment := vector2{X := 0.0, Y := 0.5})
    canvas{Slots := array{BackdropSlot, LabelSlot}}
```

文字は長さが変わるので、`Size`を省いて中身に合わせています（`SizeToContent`が`true`になります）。背景の色は、`Size`で大きさを決めています（`SizeToContent`は`false`です）。

`Size`に(0, 0)を渡すのは、省くのとは違います。「大きさ0」と決めたことになり、中身には合わせてくれません。

`Alignment`は、部品のどこを`Position`に合わせるかです。省くと左上の(0, 0)なので、位置を部品の中央で考えたいときは(0.5, 0.5)を渡します。`ZOrder`は大きい方が手前で、省くと0です。

## 宣言
```verse
# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot
```

## 関連
- [canvas_slot](../canvas_slot/README.md)
- [マス目に並べる例（vector2）](../vector2/README.md)
