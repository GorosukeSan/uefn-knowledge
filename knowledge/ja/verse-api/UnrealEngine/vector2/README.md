# vector2

> 要約: `X`と`Y`の2つの小数を持つ値。ほとんどの場合、UIの位置・大きさ・そろえる点を書くために使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
[canvas_slot](../canvas_slot/README.md)の周りで一番よく出てきます。同じ`vector2`でも、渡す場所によって意味が変わります。

| 渡す場所 | `X`・`Y`の意味 |
| --- | --- |
| 位置・大きさ | 1920×1080を基準にした長さ。Xは右、Yは下が正 |
| `anchors`の`Minimum`・`Maximum` | 画面の割合（0〜1） |
| `Alignment` | ウィジェットの中の割合（0〜1） |
| `texture_block`などの`DefaultDesiredSize` | 希望の大きさ |

## 使い方
マス目の位置を計算して、四角を3列に並べるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

square_grid_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    Columns:int = 3
    SquareCount:int = 6
    TopLeft:vector2 = vector2{X := 100.0, Y := 100.0}
    SquareSize:vector2 = vector2{X := 80.0, Y := 80.0}
    # 隣のマスまでの間隔（四角の大きさ + すき間）
    CellStep:vector2 = vector2{X := 96.0, Y := 96.0}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # 人ごとに別々に出すので、表示中にほかの人が押しても待たせない
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowGrid(PlayerUI)}

    ShowGrid(PlayerUI:player_ui)<suspends>:void =
        Grid := MakeGrid()
        PlayerUI.AddWidget(Grid)
        defer:
            PlayerUI.RemoveWidget(Grid)
        Sleep(5.0)

    MakeGrid():canvas =
        Slots := for:
            Index := 0..SquareCount - 1
            Column := Mod[Index, Columns]
            Row := Quotient[Index, Columns]
        do:
            Position := TopLeft + vector2{X := CellStep.X * Column, Y := CellStep.Y * Row}
            MakeCanvasSlot(color_block{DefaultColor := NamedColors.Orange}, Position, ?Size := SquareSize)
        canvas{Slots := Slots}
```

1マス分の間隔に列と行の番号を掛け、左上の位置へ足しています。`X`と`Y`で違う数を掛けたいので、成分ごとに書いています。同じ数を掛けるだけなら`CellStep * 2.0`のように書けます。

## 動きと注意点
- 計算する関数は`/UnrealEngine.com/Temporary/UI`にあります。同じファイルで`/UnrealEngine.com/Temporary/SpatialMath`も`using`すると、`Lerp`や`+`がどちらの物か決まらず、エラー3518になります。UIのファイルでは`UI`だけを`using`してください。
- `MakeUnitVector[]`は、長さが0に近いか、`NaN`や`Inf`が入っていると失敗します。`vector3`の`/Verse.org`版とは違い、失敗したかどうかで処理を分けられます。
- 整数だけでよい場合は[vector2i](../vector2i/README.md)があります。`ToVector2`と`ToVector2i[]`で変換できます。後者は小数を0の方へ切り捨てます。
- セーブデータに入れられます。

## 宣言
```verse
# 2-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/UI:)vector2<native><public> := struct<concrete><computes><persistable><predicts>:
```

拡張関数:

```verse
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)Length<public>()<reads>:float = external {}

# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)LengthSquared<public>()<reads>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## フィールドと関数
| 名前 | 説明 |
| --- | --- |
| `X`、`Y` | 2つの成分。省くと0。 |
| `V.Length()`、`V.LengthSquared()` | 長さ、長さの2乗。 |
| `V.MakeUnitVector[]` | 同じ向きで、長さ1の値を返す。向きが決まらなければ失敗する。 |
| `V.IsAlmostZero[Tolerance]` | 2成分とも0から`Tolerance`以内なら成功する。 |
| `V.IsFinite[]` | `NaN`や`Inf`が無ければ`V`を返す。あれば失敗する。 |

## 関連
- [canvas_slot（配置の考え方）](../canvas_slot/README.md)
- [VerseだけでUIを作る](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
