# canvas_slot

> 要約: [canvas](../canvas/README.md)の中で、ウィジェットを画面のどこに、どの大きさで置くかを決める設定です。画面の隅や中央、全面に物を置くときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 配置の考え方
位置は、3つの組み合わせで決まります。

1. `Anchors`で、画面のどこを基準にするかを割合で決める（左上が0, 0、右下が1, 1）
2. `Offsets`で、基準からのずれと大きさを決める
3. `Alignment`で、ウィジェットのどの点を基準に合わせるかを割合で決める

右上に出したいなら、基準を画面の右上にして、ウィジェットの右上の点を合わせ、内側へ少しずらします。左上からの座標で書くと、画面の縦横比が変わったときに端からずれますが、この書き方なら端に付いたままになります。

| 置きたい場所 | `Anchors`（最小・最大とも） | `Alignment` | `Offsets`の`Left`・`Top` |
| --- | --- | --- | --- |
| 左上 | (0, 0) | (0, 0) | 正の値で内側へ |
| 右上 | (1, 0) | (1, 0) | `Left`は負、`Top`は正 |
| 中央 | (0.5, 0.5) | (0.5, 0.5) | 0 |
| 下の中央 | (0.5, 1) | (0.5, 1) | `Top`を負 |

長さの単位は、1920×1080の画面での1ピクセルです。Xは右、Yは下が正なので、上へずらすときは負の値になります。

## 使い方
全面を少し暗くして、左上・右上・下の中央に物を置くデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

ScoreText<localizes>:message = "スコア 1200"
TimeText<localizes>:message = "残り 1:30"

corner_hud_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # 人ごとに別々に出すので、表示中にほかの人が押しても待たせない
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowHud(PlayerUI)}

    ShowHud(PlayerUI:player_ui)<suspends>:void =
        Hud := MakeHud()
        PlayerUI.AddWidget(Hud)
        defer:
            PlayerUI.RemoveWidget(Hud)
        Sleep(5.0)

    MakeHud():canvas =
        canvas:
            Slots := array:
                # 全面: 4辺からのすき間が0
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 1.0}}
                    Offsets := margin{}
                    SizeToContent := false
                    Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.4}
                # 左上から右へ40、下へ40
                canvas_slot:
                    Offsets := margin{Left := 40.0, Top := 40.0}
                    ZOrder := 1
                    Widget := text_block{DefaultText := ScoreText, DefaultTextColor := NamedColors.White}
                # 右上から左へ40、下へ40
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 1.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 0.0}}
                    Alignment := vector2{X := 1.0, Y := 0.0}
                    Offsets := margin{Left := -40.0, Top := 40.0}
                    ZOrder := 1
                    Widget := text_block{DefaultText := TimeText, DefaultTextColor := NamedColors.White}
                # 下の中央に、幅600・高さ24の棒
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -60.0, Right := 600.0, Bottom := 24.0}
                    SizeToContent := false
                    ZOrder := 1
                    Widget := color_block{DefaultColor := NamedColors.Orange}
```

暗くする`color_block`は、`Anchors`の最小を(0, 0)、最大を(1, 1)にして、画面いっぱいへ広げています。広げたときの`Offsets`は4辺からのすき間なので、全部0なら端まで届きます。

位置と大きさを左上から数えるだけでよければ、[MakeCanvasSlot](../UI/MakeCanvasSlot.md)の方が短く書けます。画面の右や下に付けたい物だけ、`canvas_slot`を直接書くのがオススメです。

## 大きさの決め方
`SizeToContent`が`true`なら、文字や画像がほしい大きさのまま出ます。`false`なら`Offsets`の`Right`を幅、`Bottom`を高さとして使います。名前から「右端の座標」と読みがちですが、基準が1点のときは大きさです。

省くと`true`になります。大きさを書いたのに変わらないときは、`SizeToContent := false`を忘れていないか確かめてください。

## 動きと注意点
- `ZOrder`は同じ`canvas`の中での前後で、大きい方が手前です。画面に出した別のウィジェットとの前後は、[player_ui_slot](../player_ui_slot/README.md)の`ZOrder`で決めます。
- 翻訳で文字が長くなる物は、大きさを固定せず`SizeToContent`を`true`にしておくと、はみ出しにくくなります。
- 縦や横に並べたい物は、1つずつ座標を書くより[stack_box](../stack_box/README.md)に入れて、その`stack_box`を1つ置く方が、あとで増やすときに楽です。

## 宣言
```verse
# Slot for a canvas widget.
canvas_slot<native><public> := struct:
    # The border for the margin and how the widget is resized with its parent.
    # Values are defined between 0.0 and 1.0.
    Anchors<native><public>:anchors = external {}

    # The offset that defined the size and position of the widget.
    # When the anchors are well defined, the Offsets.Left represent the distance in pixels from the Anchors Minimum.X, the Offsets.Bottom represent the distance in pixel from the Anchors Maximum.Y, effectively controlling the desired widget size. When the anchors are not well defined, the Offsets.Left and Offsets.Top represent the widget position and Offsets.Right and Offset.Bottom represent the widget size.
    Offsets<native><public>:margin = external {}

    # When true we use the widget's desired size. The size calculated by the Offsets is ignored.
    SizeToContent<native><public>:logic = external {}

    # Alignment is the pivot/origin point of the widget.
    # Starting in the upper left at (0.0,0.0), ending in the lower right at (1.0,1.0).
    Alignment<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Z Order of this slot relative to other slots in this canvas panel.
    # Higher values are rendered last (and so they will appear to be on top)
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # The widget assigned to this slot.
    Widget<native><public>:widget
```

## 関連
- [anchors](../anchors/README.md)
- [margin](../margin/README.md)
- [VerseだけでUIを作る](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
