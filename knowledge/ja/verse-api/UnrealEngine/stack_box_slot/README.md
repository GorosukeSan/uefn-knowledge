# stack_box_slot

> 要約: [stack_box](../stack_box/README.md)に並べる1つ分の設定です。余白、そろえ方、残りの場所をどれだけもらうかを決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
名前と点数を左右に離した行を作り、縦に積む例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

PlainText<localizes>(Text:string):message = "{Text}"
ScoreNumber<localizes>(Score:int):message = "{Score}"

ranking_row := struct:
    Name:string
    Score:int

ranking_board_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # 人ごとに別々に出すので、表示中にほかの人が押しても待たせない
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowBoard(PlayerUI)}

    ShowBoard(PlayerUI:player_ui)<suspends>:void =
        Board := MakeBoard()
        PlayerUI.AddWidget(Board)
        defer:
            PlayerUI.RemoveWidget(Board)
        Sleep(5.0)

    MakeBoard():canvas =
        Rows := array:
            ranking_row{Name := "Alpha", Score := 1200}
            ranking_row{Name := "Bravo", Score := 950}
            ranking_row{Name := "Charlie", Score := 80}
        RowSlots := for (Index -> Row : Rows):
            # 2行目から上を空ける
            TopGap := if (Index > 0) then 12.0 else 0.0
            stack_box_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                VerticalAlignment := vertical_alignment.Top
                Padding := margin{Top := TopGap}
                Widget := MakeRow(Row)
        List := stack_box{Orientation := orientation.Vertical, Slots := RowSlots}
        # 幅400・高さ200。左上から(100, 100)
        ListSlot := MakeCanvasSlot(List, vector2{X := 100.0, Y := 100.0}, ?Size := vector2{X := 400.0, Y := 200.0})
        canvas{Slots := array{ListSlot}}

    MakeRow(Row:ranking_row):stack_box =
        stack_box:
            Orientation := orientation.Horizontal
            Slots := array:
                # 残りの幅を全部もらい、左にそろえる
                stack_box_slot:
                    Distribution := option{1.0}
                    HorizontalAlignment := horizontal_alignment.Left
                    Widget := text_block{DefaultText := PlainText(Row.Name), DefaultTextColor := NamedColors.White}
                stack_box_slot:
                    Widget := text_block{DefaultText := ScoreNumber(Row.Score), DefaultTextColor := NamedColors.Yellow}
```

名前のスロットにだけ`Distribution := option{1.0}`を付けています。残りの幅を名前がもらうので、点数は右端へ押し出されます。

行を積む側では`HorizontalAlignment := horizontal_alignment.Fill`と書いて、行を板の幅いっぱいに広げています。省くと行は文字の幅のまま中央に置かれ、右端がそろいません。

## 残りの場所の分け方
`Distribution`は、並ぶ向きの残りを分ける割合です。

| 書き方 | もらう場所 |
| --- | --- |
| 省く（`false`） | ウィジェットがほしい大きさの分だけ |
| `option{1.0}`が1つ | 残りの全部 |
| `option{1.0}`と`option{2.0}` | 残りを1対2で分ける |

残りを分けるには、`stack_box`自身に決まった幅や高さが必要です。`SizeToContent`の`canvas_slot`へ入れると中身の大きさまで縮むので、残りがありません。

そろえ方（`HorizontalAlignment`・`VerticalAlignment`）は、もらった場所の中での位置です。

## 動きと注意点
- そろえ方を省くと、縦も横も`Center`です（v44.00）。左にそろえたい一覧では`Left`、広げたい行では`Fill`を必ず書いてください。
- 項目の間を空けるときは、2つ目以降の上側だけに`Padding`を付けると、上下の端に余分なすき間が出ません。

## 宣言
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}

    # The available space will be distributed proportionally.
    # If not set, the slot will use the desired size of the widget.
    Distribution<native><public>:?float = external {}
```

## 関連
- [horizontal_alignment](../horizontal_alignment/README.md)
- [vertical_alignment](../vertical_alignment/README.md)
- [margin](../margin/README.md)
