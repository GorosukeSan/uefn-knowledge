# texture_block
> 要約: テクスチャ（画像）を画面に出す部品です。アイコン、地図、絵のカードに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
絵を1枚出すならこれです。一色の四角で足りるなら[color_block](../color_block/README.md)、動く模様やゲージのように絵を計算で変えたいなら[material_block](../material_block/README.md)を選びます。

`DefaultImage`にはデフォルト値が無く、画像なしでは作れません。画像があるときだけ出したい場合は、`?texture`で受けて、中身があるときに作ります。

## 使い方
全員の画面の左上にアイコンを出し、ミッションが始まったら絵と色を替える例です。画像は2枚とも、エディタで入れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

mission_icon_device := class(creative_device):

    @editable
    LockedImage:?texture = false

    @editable
    OpenImage:?texture = false

    @editable
    MissionStart:trigger_device = trigger_device{}

    var IsOpen:logic = false

    # 部品は1人に1つ
    var Icons:[player]texture_block = map{}

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowIcon)
        for (Player : GetPlayspace().GetPlayers()):
            ShowIcon(Player)
        MissionStart.TriggeredEvent.Await()
        set IsOpen = true
        for (Icon : Icons):
            Refresh(Icon)

    ShowIcon(Player:player):void =
        if (Image := LockedImage?, PlayerUI := GetPlayerUI[Player]):
            Icon := texture_block:
                DefaultImage := Image
                DefaultTint := NamedColors.DimGray
                DefaultDesiredSize := vector2{X := 64.0, Y := 64.0}
            if (set Icons[Player] = Icon) {}
            Refresh(Icon)
            Slot := MakeCanvasSlot(Icon, vector2{X := 40.0, Y := 40.0})
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})

    Refresh(Icon:texture_block):void =
        if (IsOpen?, Image := OpenImage?):
            Icon.SetImage(Image)
            Icon.SetTint(NamedColors.White)
```

絵は`SetImage`で差し替えられるので、状態ごとに部品を作り直す必要はありません。`SetTint`の色は、画像に掛け算されます。4色の画像に赤を掛けると、赤い成分だけが残りました（v44.00）。色を変えて使うアイコンは、白で描いておくと指定した色がそのまま出ます。

## 動きと注意点
### 大きさは画像から決まらない
何も指定しないと、画像の解像度に関係なく32×32で出ます。`DefaultDesiredSize`は毎回書いておきましょう。効くのは、入れる側が部品の大きさに合わせるとき（`SizeToContent := true`のcanvasなど）で、`Fill`のスロットでは枠の大きさになります（[color_blockの説明](../color_block/README.md)）。

`SetDesiredSize`は値を丸めません。負の数もそのまま入るので、計算した大きさは先に`Clamp`します。

### 画像を並べて埋める
枠より小さい画像は、デフォルトでは引き伸ばされます（`Stretch`）。同じ模様をくり返したいときは、`SetTiling(image_tiling.Repeat, image_tiling.Repeat)`のように、横、縦の順で渡します。

### 色を読んで比べない
デフォルトの色は白ですが、`GetTint()`で読むと(1.000018, 0.999926, 0.999927)で、ちょうど1にはなりません（v44.00）。状態の判定には使わないでください。

## 宣言
```verse
# A widget to display a texture.
texture_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:texture

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The horizontal tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultHorizontalTiling<native><public>:image_tiling = external {}

    # The vertical tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultVerticalTiling<native><public>:image_tiling = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:texture):void

    # Gets the image to render.
    GetImage<native><public>():texture

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the tiling option when the image is smaller than the allocated size.
    SetTiling<native><public>(InHorizontalTiling:image_tiling, InVerticalTiling:image_tiling):void

    # Gets the tiling option.
    GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultImage` | `texture` | 出す画像。必ず書く。 |
| `DefaultTint` | `color` | 作るときに画像へ掛ける色。デフォルトは白（元の色のまま）。 |
| `DefaultDesiredSize` | `(/UnrealEngine.com/Temporary/UI:)vector2` | 作るときの希望の大きさ（px）。デフォルトは32×32。 |
| `DefaultHorizontalTiling` | `image_tiling` | 作るときの横の埋め方（[image_tiling](../image_tiling/README.md)）。デフォルトは`Stretch`。 |
| `DefaultVerticalTiling` | `image_tiling` | 作るときの縦の埋め方。デフォルトは`Stretch`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetImage` | 画像を差し替える。 |
| `GetImage` | 出している画像を返す。 |
| `SetTint` | 画像に掛ける色を変える。 |
| `GetTint` | 掛けている色をACES 2065-1の値で返す。 |
| `SetDesiredSize` | 希望の大きさ（px）を変える。 |
| `GetDesiredSize` | 希望の大きさを返す。 |
| `SetTiling` | 枠より小さい画像の埋め方を、横、縦の順で変える。 |
| `GetTiling` | 埋め方を（横, 縦）のタプルで返す。 |

## 関連
- [WBPを使わないUI](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
- [image_tiling](../image_tiling/README.md)
