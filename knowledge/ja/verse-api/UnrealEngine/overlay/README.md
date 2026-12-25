# overlay

> 要約: 部品を同じ場所に重ねる入れ物です。文字に背景を付ける、ゲージの上に数字を載せる、枠を付ける、といった組み立てに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
一番のメリットは、背景が中身に合わせて伸びることです。[canvas](../canvas/README.md)でも重ねられますが、背景の大きさをpxで決めることになり、文字が長くなるとはみ出します。文字と背景の組は`overlay`で作り、それを`canvas`で画面の位置に置きます。

## 使い方
次の例は、エリアに入った人に、名前の札を3秒出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 入ったエリアの名前を、背景つきの札で 3 秒出す
area_plate_device := class(creative_device):
    @editable
    Area:volume_device = volume_device{}

    AreaName<localizes>:message = "見晴らしの丘"

    OnBegin<override>()<suspends>:void =
        Area.AgentEntersEvent.Subscribe(OnEnter)

    OnEnter(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowPlate(PlayerUI)}

    ShowPlate(PlayerUI:player_ui)<suspends>:void =
        Root := PlaceOnScreen(MakePlate(AreaName))
        PlayerUI.AddWidget(Root)
        defer:
            PlayerUI.RemoveWidget(Root)
        Sleep(3.0)

    MakePlate(Text:message):overlay =
        Back := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
        Label := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}
        overlay:
            Slots := array:
                # 先に書いた物が奥になる
                overlay_slot:
                    Widget := Back
                    HorizontalAlignment := horizontal_alignment.Fill
                    VerticalAlignment := vertical_alignment.Fill
                overlay_slot:
                    Widget := Label
                    Padding := margin{Left := 32.0, Top := 12.0, Right := 32.0, Bottom := 12.0}

    # 画面のどこに置くかは canvas で決める
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 0.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := 120.0}
                    SizeToContent := true
                    Widget := Content
```

足した順に手前へ重なるので、背景、文字の順に書きます。札の大きさを決めているのは文字と`Padding`で、背景は`Fill`でその大きさまで広がります。

`Fill`を書き忘れると、背景は希望の大きさのまま中央に小さく出ます。`color_block`なら32×32の四角が文字の裏に隠れるので、「背景が出ない」ときはまずここを見ましょう。

## 動きと注意点
### 後から足した物は一番手前
`AddWidget`は末尾に足すので、背景を後から付けると文字が隠れます。出したり消したりしたい背景は、最初に入れておいて`SetVisibility`で切り替えます。`RemoveWidget`で1つ外しても、ほかの部品は残ります。

### 枠線を付ける
枠を描く部品は無いので、一回り大きい四角を敷いて作ります。奥に枠の色を`Fill`で、手前に札を`Padding`4で入れると、はみ出した4pxが枠に見えます。札の背景が半透明だと枠の色が全体に透けるので、不透明にしてください。

## 宣言
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
    # The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]overlay_slot = external {}

    # Add a new child slot to the overlay. Slots are added at the end.
    AddWidget<native><public>(Slot:overlay_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Slots` | 作るときに入れておく中身。先に書いた物が奥。後の追加と削除は反映されない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddWidget` | 一番手前に部品を足す。 |
| `RemoveWidget` | 渡した部品だけを外す。 |

## 関連
- [overlay_slot](../overlay_slot/README.md)
- [color_block](../color_block/README.md)
- [会話ウィンドウのサンプル](../../../uefn/06_Samples/DialogBox.md)
