# stack_box

> 要約: 部品を縦か横に一列に並べる入れ物です。メニューのボタン、得点表の行、名前と値段の組など、並べ物はこれで作ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
部品ごとの座標を決めなくても、前の部品の大きさに合わせて次が並びます。行が増えたり文字が長くなったりする所に向いています。同じ場所に重ねたいなら[overlay](../overlay/README.md)、画面の決まった位置に置きたいなら[canvas](../canvas/README.md)です。

表を作るときは、横の`stack_box`で1行を作り、それを縦の`stack_box`に入れます。

## 使い方
`Orientation`に向きを書いて作り、[stack_box_slot](../stack_box_slot/README.md)で部品を足します。次の例は、新しいお知らせを下に足して、5行を超えたら一番古い行を消します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 1 人分の「お知らせの履歴」。新しい行を下に足し、古い行から消す
message_log := class:
    List:stack_box = stack_box{Orientation := orientation.Vertical}
    MaxLines:int = 5
    var Lines:[]text_block = array{}

    Add(Text:message):void =
        Line := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White, DefaultTextSize := 24.0}
        Slot := stack_box_slot:
            Widget := Line
            HorizontalAlignment := horizontal_alignment.Left
            Padding := margin{Bottom := 6.0}
        List.AddWidget(Slot)
        set Lines += array{Line}
        if:
            Lines.Length > MaxLines
            Oldest := Lines[0]
            Rest := Lines.RemoveElement[0]
        then:
            List.RemoveWidget(Oldest)
            set Lines = Rest

# 誰かがトリガーを踏むたびに、全員の履歴に 1 行足す。履歴を出すのは、始まったときにいる人だけ
message_log_device := class(creative_device):
    @editable
    CheckpointTrigger:trigger_device = trigger_device{}

    PassedText<localizes>(Runner:agent):message = "{Runner} が通過"

    var Logs:[]message_log = array{}

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            PlayerUI := GetPlayerUI[Player]
        do:
            PlayerLog := message_log{}
            PlayerUI.AddWidget(PlaceOnScreen(PlayerLog.List))
            set Logs += array{PlayerLog}
        CheckpointTrigger.TriggeredEvent.Subscribe(OnPassed)

    OnPassed(MaybeAgent:?agent):void =
        if (Runner := MaybeAgent?):
            for (PlayerLog : Logs):
                PlayerLog.Add(PassedText(Runner))

    # 画面のどこに置くかは canvas で決める
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.0, Y := 0.5}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Left := 40.0}
                    SizeToContent := true
                    Widget := Content
```

`RemoveWidget`には部品そのものを渡すので、足した順に`Lines`へ覚えています。行を外すと、下の行が上へ詰まります。

## 動きと注意点
### 足せるのは末尾だけ
`AddWidget`はいつも最後に足します。途中へ差し込む関数は無いので、並べ替えたいときは、行は動かさず文字を入れ替えるか、`stack_box`ごと作り直します。

### そろえと幅
slotの揃えを書かないと中央に置かれます。文の頭をそろえたい一覧では`HorizontalAlignment := horizontal_alignment.Left`を書いてください。

余った幅を分けたいときは、slotの`Distribution`に`option{1.0}`を入れます。名前の側だけに入れると、値段は必要な幅だけを使い、残りが全部名前に渡るので、値段が右端にそろいます。名前は広がった幅の中央に置かれるので、名前のslotには`HorizontalAlignment`の`Left`も書きます。分ける余りが要るので、外側のslotは`Fill`にします。

### 消すか、隠すか
行を一時的に見えなくするだけなら、外さずに`SetVisibility`を使えます。`Collapsed`なら下の行が詰まり、`Hidden`なら空いたままです。

## 宣言
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
    # The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]stack_box_slot = external {}

    # The orientation of the stack box. Either stack widgets horizontal or vertical.
    Orientation<native><public>:orientation

    # Add a new child slot to the stack box. Slots are added at the end.
    AddWidget<native><public>(Slot:stack_box_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Slots` | 作るときに入れておく中身。後の追加と削除は反映されない。 |
| `Orientation` | 並べる向き。`orientation.Vertical`か`orientation.Horizontal`。デフォルト値が無いので必ず書く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddWidget` | 列の最後に部品を足す。 |
| `RemoveWidget` | 渡した部品を外し、後ろを詰める。 |

## 関連
- [stack_box_slot](../stack_box_slot/README.md)
- [順位表のサンプル](../../../uefn/06_Samples/LeaderboardSort.md)
- [選択メニューのサンプル](../../../uefn/06_Samples/ChoiceMenu.md)
