# color_block

> 要約: 一色で塗った四角を出す部品です。文字の背景、画面を暗くする幕、枠線、体力やチャージのゲージに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
画像を用意しなくても、色と大きさだけでパネルやゲージを作れます。模様や角丸のある見た目が必要になったら、画像を出す[texture_block](../texture_block/README.md)に替えます。

この型に子は入れられません。文字を載せるときは、[overlay](../overlay/README.md)に`color_block`、文字の順で重ねます。

## 使い方
ゲージは、背景と中身の2枚を重ねて、中身の幅だけを変えて作ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# ボタンを押すと、5 秒かけて右へ伸びるゲージを出す
charge_gauge_device := class(creative_device):
    @editable
    ChargeButton:button_device = button_device{}

    GaugeWidth:float = 400.0
    GaugeHeight:float = 24.0
    ChargeSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        ChargeButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{Charge(PlayerUI)}

    Charge(PlayerUI:player_ui)<suspends>:void =
        Back := color_block:
            DefaultColor := NamedColors.Black
            DefaultOpacity := 0.6
            DefaultDesiredSize := vector2{X := GaugeWidth, Y := GaugeHeight}
        Fill := color_block:
            DefaultColor := NamedColors.SkyBlue
            DefaultDesiredSize := vector2{X := 0.0, Y := GaugeHeight}
        Gauge := overlay:
            Slots := array:
                overlay_slot{Widget := Back}
                # 左に寄せると、幅を変えたときに右へ伸びる
                overlay_slot{Widget := Fill, HorizontalAlignment := horizontal_alignment.Left}
        Root := PlaceOnScreen(Gauge)
        PlayerUI.AddWidget(Root)
        defer:
            PlayerUI.RemoveWidget(Root)

        StartTime := GetSimulationElapsedTime()
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / ChargeSeconds, 0.0, 1.0)
            Fill.SetDesiredSize(vector2{X := GaugeWidth * Ratio, Y := GaugeHeight})
            if (Ratio >= 1.0):
                break
            Sleep(0.0)
        Fill.SetColor(NamedColors.Gold)
        Sleep(1.0)

    # 画面のどこに置くかは canvas で決める
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 1.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := -200.0}
                    SizeToContent := true
                    Widget := Content
```

`SetDesiredSize`には割合ではなくpxを渡すので、全体の幅に割合を掛けます。先に`Clamp`で0.0〜1.0に収めているのは、この関数が値を丸めないためです。負の値もそのまま入るので、範囲は呼ぶ側で守ります。

`Fill`のslotを左に寄せているところが、伸びる向きを決めています。書かないと中央に置かれて、両側へ伸びます。

## 動きと注意点
### 大きさが効く場所、効かない場所
何も指定しないと、白くて不透明な32×32の四角になります。この「希望の大きさ」が使われるのは、入れる側が部品の大きさに合わせるとき、つまり`SizeToContent := true`のcanvasや、`Fill`でないslotに入れたときです。`Fill`のslotや、大きさを決めたcanvasの中では、入れ物の大きさまで広がるので`SetDesiredSize`は見た目に効きません。

背景なら`Fill`にして文字に合わせて伸ばし、ゲージなら`Fill`にせず自分で幅を決める、と使い分けます。

### 色を読んで状態を判断しない
`GetColor`が返すのは、ACES 2065-1という色空間に直した値です。`NamedColors.Red`を入れて読み戻すと約(0.44, 0.09, 0.02)になり、(1, 0, 0)にはなりません。「今は赤か」で処理を分けるのではなく、色を決めた元の値（残り体力など）で分けてください。

## 宣言
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
    # The color of the widget. Used only during initialization of the widget and not modified by SetColor.
    DefaultColor<native><public>:color = external {}

    # The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity.
    DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the widget's color.
    SetColor<native><public>(InColor:color):void

    # Gets the widget's color.
    GetColor<native><public>():color

    # Sets the widgets's opacity.
    SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the widget's opacity.
    GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `DefaultColor` | 作るときの色。デフォルトは白。 |
| `DefaultOpacity` | 作るときの不透明度。0.0で透明、1.0（デフォルト）で不透明。 |
| `DefaultDesiredSize` | 作るときの希望の大きさ（px）。デフォルトは32×32。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetColor` | 色を変える。 |
| `GetColor` | 色をACES 2065-1の値で返す。 |
| `SetOpacity` | 不透明度（0.0〜1.0）を変える。 |
| `GetOpacity` | 不透明度を返す。 |
| `SetDesiredSize` | 希望の大きさ（px）を変える。値は丸められない。 |
| `GetDesiredSize` | 希望の大きさを返す。画面に出ている実際の大きさではない。 |

## 関連
- [進み具合のバーのサンプル](../../../uefn/06_Samples/ProgressBarHud.md)
- [overlay](../overlay/README.md)
- [重ね表示と遮蔽](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)
