# canvas

> 要約: 部品を画面の好きな位置に置ける入れ物です。右上に得点、中央に警告、のように、HUDの位置はこの型で決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
画面の端や中央を基準に置きたいときに使います。部品どうしの並びまで座標で書くと、文字が長くなっただけで重なります。並べるのは[stack_box](../stack_box/README.md)、背景に重ねるのは[overlay](../overlay/README.md)に任せて、できた塊を1つの`canvas`に置く形がオススメです。

## 使い方
[canvas_slot](../canvas_slot/README.md)に「どこに」と「何を」を書いて`AddWidget`し、最後に`canvas`を[player_ui](../player_ui/README.md)へ足します。次の例は、左上にエリア名を出し続け、ボタンが押されたら中央の上に警告を3秒だけ足します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 左上にエリア名を出しておき、ボタンが押されたら中央上に警告を 3 秒足す
# 出すのは、始まったときにいる人だけ
area_hud_device := class(creative_device):
    @editable
    AlarmButton:button_device = button_device{}

    AreaText<localizes>:message = "地下倉庫"
    AlarmText<localizes>:message = "警報が鳴っている"

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            PlayerUI := GetPlayerUI[Player]
        do:
            Root := canvas{}
            Root.AddWidget(MakeSlot(MakeLabel(AreaText, NamedColors.White), 0.0, 0.0, 40.0, 40.0))
            PlayerUI.AddWidget(Root)
            spawn{AlarmLoop(Root)}

    AlarmLoop(Root:canvas)<suspends>:void =
        Alarm := MakeLabel(AlarmText, NamedColors.Red)
        loop:
            AlarmButton.InteractedWithEvent.Await()
            Root.AddWidget(MakeSlot(Alarm, 0.5, 0.0, 0.0, 160.0))
            Sleep(3.0)
            Root.RemoveWidget(Alarm)

    MakeLabel(Text:message, TextColor:color):text_block =
        text_block{DefaultText := Text, DefaultTextColor := TextColor}

    # X・Y: 画面と部品のどこを合わせるか（0.0〜1.0）。Right・Down: そこからずらす px
    MakeSlot(Content:widget, X:float, Y:float, Right:float, Down:float):canvas_slot =
        Point := vector2{X := X, Y := Y}
        canvas_slot:
            Anchors := anchors{Minimum := Point, Maximum := Point}
            Alignment := Point
            Offsets := margin{Left := Right, Top := Down}
            SizeToContent := true
            Widget := Content
```

`Anchors`は画面のどこを基準にするか、`Alignment`は部品のどこをそこに合わせるかです。同じ値にしておくと、右端に置いても部品が画面の外へはみ出しません。`Offsets`はそこからずらす量で、単位は1080pの画面でのpxです。

`canvas`は画面に出したまま、中身だけを足したり外したりできます。警告の部品はループの外で1回だけ作り、同じ物を使い回しています。

## 動きと注意点
### 前後の順番
同じ`canvas`の中では、`canvas_slot`の`ZOrder`が大きい物ほど手前に出ます。メニューの上にダイアログを重ねるような画面では、0、50、100のように間を空けて決めておくと、後から挟めます（[重ね表示](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)）。

### Slotsは作るときだけ
`canvas{Slots := array{…}}`のように最初から中身を入れて作ることもできます。ただ、`Slots`は作るときの値で、`AddWidget`や`RemoveWidget`をしても変わりません。後で外す部品は、変数に覚えておいてください。

`AddWidget`で足した部品なら、入っているかを部品の`GetParentWidget[]`で調べられます。v44.00で試したとき、`Slots`に書いて作った部品では`GetParentWidget[]`が失敗しました。後で調べたい部品は`AddWidget`で足しておきます。

### 外すのは同じ部品
`RemoveWidget`には、足したときと同じ部品を渡します。もう外した部品や、入っていない部品を渡してもエラーにはならず、何も起きません（v44.00）。消えないときは、作り直した別の部品を渡していないか確かめましょう。

## 宣言
```verse
# Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
canvas<native><public> := class<final>(widget):
    # The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]canvas_slot = external {}

    # Adds a new child slot to the canvas.
    AddWidget<native><public>(Slot:canvas_slot):void

    # Removes a slot containing the given widget.
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Slots` | 作るときに入れておく中身。後の追加と削除は反映されない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddWidget` | slotに書いた位置に部品を足す。画面に出した後でも使える。 |
| `RemoveWidget` | 渡した部品を外す。 |

## 関連
- [canvas_slot](../canvas_slot/README.md)
- [WBPを使わないUI](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
- [得点HUDのサンプル](../../../uefn/06_Samples/ScoreHud.md)
