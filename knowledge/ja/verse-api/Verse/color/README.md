# color
> 要約: 赤・緑・青の3つの数で色を表す値です。UI、光、マテリアルの色は、すべてこの型で渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Colors`

## 使いどころ
`color{R := 1.0, …}`と自分で数を書く場面は、ほとんどありません。名前のある色は[NamedColors](../NamedColors/README.md)、画像ソフトの色コードは`MakeColorFromHex("#FF8000")`のように、[Colors](../Colors/README.md)の関数で作ってください。

というのも、この型の中身は画面の色とは違う基準（ACES 2065-1、線形）の数だからです。純粋な赤の`NamedColors.Red`を読むと、(1, 0, 0)ではなく約(0.44, 0.09, 0.02)が入っています。1.0を入れても、画面で見慣れた赤にはなりません。

## 使い方
`@editable`にすると、エディタで色を選べます。セーブデータにも入れられるので、プレイヤーが選んだ色を残せます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

team_banner_device := class(creative_device):
    # エディタで選ぶチームの色
    @editable
    TeamColor:color = NamedColors.SkyBlue

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), PlayerUI := GetPlayerUI[Player]):
            Banner := color_block{DefaultColor := TeamColor}
            BannerSize := vector2{X := 400.0, Y := 12.0}
            Slot := MakeCanvasSlot(Banner, vector2{X := 40.0, Y := 40.0}, ?Size := BannerSize)
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})
```

`@editable`のデフォルト値を`color{}`にすると、3つとも0の黒になります。選び忘れに気付きやすいように、見える色を入れておきましょう。

## 動きと注意点
- 白は、`NamedColors.White`と`MakeColorFromSRGB(1.0, 1.0, 1.0)`のように作り方が違っても`=`で一致しました（v44.00）。ただし、部品から`GetTint()`などで読み戻した色は値が変わっていることがあるので、`=`で状態を見分ける使い方はしません。
- 不透明度は入っていません。`color_block`の`DefaultOpacity`のように別に渡すか、[color_alpha](../color_alpha/README.md)を使います。

## 宣言
```verse
@import_as("/*.FVColor")
# Represents colors as RGB triples in the ACES 2065-1 color space.
# Component values are linear (i.e. `*gamma* = 1.0`).
color<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # Red component of this `color`.
    R<native><predicts><public>:float = external {}

    @editable
    # Green component of this `color`.
    G<native><predicts><public>:float = external {}

    @editable
    # Blue component of this `color`.
    B<native><predicts><public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `R` | `float` | 赤。デフォルトは0.0。 |
| `G` | `float` | 緑。デフォルトは0.0。 |
| `B` | `float` | 青。デフォルトは0.0。 |

## 関連
- [Colors（色を作る・変換する）](../Colors/README.md)
- [NamedColors](../NamedColors/README.md)
