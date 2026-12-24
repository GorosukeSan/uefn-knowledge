# material_block
> 要約: マテリアルを画面に出す部品です。円形のゲージや光る枠のように、画像1枚では作れない見た目に使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
絵をそのまま出すだけなら[texture_block](../texture_block/README.md)で足ります。割合に合わせて欠ける円や、流れる模様のように、マテリアルのパラメーターで見た目を変えたいときにこちらを選びます。

`DefaultImage`には、プロジェクトのマテリアルをVerseのクラスとして渡します。マテリアルが公開しているパラメーターは、そのクラスのフィールドになります（[マテリアルのパラメーターをVerseから変える](../../../uefn/03_UI_Presentation/MaterialParametersFromVerse.md)）。

## 使い方
ボタンを押した人の画面で、待ち時間の間だけアイコンを暗くする例です。`Look`には、プロジェクトのマテリアルをエディターで入れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

cooldown_icon_device := class(creative_device):

    @editable
    SkillButton:button_device = button_device{}

    # アイコンに使うマテリアル
    @editable
    Look:?material = false

    @editable
    CooldownSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowIcon)
        for (Player : GetPlayspace().GetPlayers()):
            ShowIcon(Player)

    ShowIcon(Player:player):void =
        if (Image := Look?, PlayerUI := GetPlayerUI[Player]):
            Icon := material_block:
                DefaultImage := Image
                DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
            Slot := MakeCanvasSlot(Icon, vector2{X := 40.0, Y := 40.0})
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})
            spawn{WatchSkill(Player, Icon)}

    WatchSkill(Player:player, Icon:material_block)<suspends>:void =
        loop:
            Agent := SkillButton.InteractedWithEvent.Await()
            if (Agent = Player):
                Icon.SetTint(NamedColors.DimGray)
                Sleep(CooldownSeconds)
                Icon.SetTint(NamedColors.White)
```

`SetTint`の色は、マテリアルの色に掛け算されます。マゼンタのマテリアルに赤を掛けると赤になりました（v44.00）。マテリアルの側を触らずに、暗くしたり色味を変えたりできます。

## 動きと注意点
- 何も指定しないと32×32で出ます。`DefaultDesiredSize`は毎回書いておきましょう。
- 元のマテリアルへ戻すことがあるなら、`DefaultImage`を当てにせず、自分で変数に持っておきます。digestでは「`SetImage`では変わらない」とされていますが、パラメーターの値だけが違う同じマテリアルを`SetImage`で渡すと、`DefaultImage`のパラメーターも新しい方の値になっていました（v44.00）。
- `SetDesiredSize`は値を丸めず、負の数もそのまま入ります。
- `GetTint`が返すのは、ACES 2065-1に直した値です。設定した色とは数が変わるので、状態の判定には使いません。

## 宣言
```verse
# A widget to display a material.
material_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:material

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:material):void

    # Gets the image to render.
    GetImage<native><public>():material

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultImage` | `material` | 出すマテリアル。必ず書く。 |
| `DefaultTint` | `color` | 作るときに掛ける色。デフォルトは白（元の色のまま）。 |
| `DefaultDesiredSize` | `(/UnrealEngine.com/Temporary/UI:)vector2` | 作るときの希望の大きさ（px）。デフォルトは32×32。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetImage` | マテリアルを差し替える。 |
| `GetImage` | 出しているマテリアルを返す。 |
| `SetTint` | 掛ける色を変える。 |
| `GetTint` | 掛けている色を返す。 |
| `SetDesiredSize` | 希望の大きさ（px）を変える。 |
| `GetDesiredSize` | 希望の大きさを返す。 |

## 関連
- [texture_block](../texture_block/README.md)
- [color_block（大きさが効く場所）](../color_block/README.md)
