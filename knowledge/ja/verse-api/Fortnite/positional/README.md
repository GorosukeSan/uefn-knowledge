# positional

> 要約: レベルの中で位置を持つ物に共通のインターフェースです。キャラクター、小道具、デバイス、乗り物の位置と向きを、同じ関数で調べられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使い方
次の例は、2つの物の間の距離をcmで返します。引数の型を`positional`にしておくと、キャラクターでも小道具でも渡せます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Game }
using { /Verse.org/SpatialMath }

DistanceBetween(A:positional, B:positional)<transacts>:float =
    Distance(A.GetGlobalTransform().Translation, B.GetGlobalTransform().Translation)
```

## 動きと注意点
### 2つの関数は座標の表し方が違う
同じ位置を返しますが、型が違います。

| 関数 | 型 | 軸 |
| --- | --- | --- |
| `GetGlobalTransform()` | `/Verse.org/SpatialMath`の`transform` | `Forward`、`Left`、`Up` |
| `GetTransform()` | `/UnrealEngine.com/Temporary/SpatialMath`の`transform` | `X`（前）、`Y`（右）、`Z`（上） |

`Left`は左が正、`Y`は右が正なので、符号が逆になります。Scene Graphの`entity`と組み合わせるなら`GetGlobalTransform()`のほうが、変換なしで使えます（[2つの型の違い](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)）。

### 位置を変える関数は無い
このインターフェースでできるのは、調べることだけです。動かすときは、それぞれの型の`TeleportTo[]`を使います。

## 宣言
```verse
# Implemented by objects to allow reading position information.
positional<native><public> := interface<epic_internal>:
    # Returns the transform of the object.
    GetTransform<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform

    # Returns the transform of the object.
    GetGlobalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetGlobalTransform` | 位置・回転・大きさを`/Verse.org`の型で返す |
| `GetTransform` | 位置・回転・大きさを`/UnrealEngine.com`の型で返す |

## 関連
- [fort_character](../fort_character/README.md)
- [creative_prop](../creative_prop/README.md)
