# anchors

> 要約: `canvas`の中で、ウィジェットの基準を画面のどこに置くかを、0〜1の割合で決める値です。[canvas_slot](../canvas_slot/README.md)の`Anchors`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
`Minimum`が左上側、`Maximum`が右下側です。2つを同じ値にすると基準は1点になり、違う値にすると、その間へ引き伸ばされます。

| `Minimum` | `Maximum` | 基準 |
| --- | --- | --- |
| (0, 0) | (0, 0) | 左上の1点。省いたときの値 |
| (0.5, 0.5) | (0.5, 0.5) | 中央の1点 |
| (1, 1) | (1, 1) | 右下の1点 |
| (0, 0) | (1, 1) | 画面全体に広げる |
| (0, 1) | (1, 1) | 下の辺に沿って、横いっぱいに広げる |

基準が1点か広げるかで、一緒に書く`Offsets`の意味も変わります。1点なら`Right`と`Bottom`は幅と高さ、広げた向きでは端からのすき間です（[margin](../margin/README.md)）。

広げるときは`canvas_slot`の`SizeToContent`を`false`にします。省くと`true`なので、ウィジェットがほしい大きさのまま出てしまいます。

次の部品は、画面の下に高さ80の帯を敷きます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

MakeBottomBand<public>():canvas_slot =
    canvas_slot:
        Anchors := anchors{Minimum := vector2{X := 0.0, Y := 1.0}, Maximum := vector2{X := 1.0, Y := 1.0}}
        Offsets := margin{Top := -80.0, Bottom := 80.0}
        SizeToContent := false
        Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
```

横は広げているので、左右のすき間が0です。縦は1点なので、`Top`が位置、`Bottom`が高さになり、下の辺から80だけ上に始まって高さ80で終わります。

範囲は0〜1です。外の値を書いてもコンパイルエラーにはならないので、打ち間違いに気をつけてください。

## 宣言
```verse
# The anchors of a `widget` determine its the position and sizing relative to its parent.
# `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
anchors<native><public> := struct<concrete><computes>:
    # Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`.
    Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`.
    Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## 関連
- [canvas_slot（配置の考え方）](../canvas_slot/README.md)
