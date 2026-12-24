# image_tiling

> 要約: 画像を枠に合わせて引き伸ばすか、同じ模様として並べるかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
[texture_block](../texture_block/README.md)に、横と縦を別々に渡します。次の例は、細い模様の画像を横に並べて、区切り線にします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }

MakeDivider(Pattern:texture):texture_block =
    texture_block:
        DefaultImage := Pattern
        DefaultDesiredSize := vector2{X := 800.0, Y := 16.0}
        DefaultHorizontalTiling := image_tiling.Repeat
```

作るときは`DefaultHorizontalTiling`と`DefaultVerticalTiling`、作ったあとで変えるなら`SetTiling(横, 縦)`です。

何も書かなければ`Stretch`で、枠の大きさまで引き伸ばされます。`Repeat`にしても見た目が変わらないときは、画像が枠より小さいかを確かめます。くり返しが見えるのは、画像の方が小さいときだけです。

## 宣言
```verse
# Tiling options values
image_tiling<native><public> := enum:
    # Stretch the image to fit the available space.
    Stretch
    # Repeat/Wrap the image to fill the available space.
    Repeat
```

## 値
| 値 | 意味 |
| --- | --- |
| `Stretch` | 枠いっぱいに引き伸ばす |
| `Repeat` | 枠が埋まるまで並べる |

## 関連
- [texture_block](../texture_block/README.md)
