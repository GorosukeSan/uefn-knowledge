# Colors.Over

> 要約: アルファ合成（CA1 を CA2 の上に重ねる）。結果のアルファが 0 なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values.
# Alpha components are clamped between `0.0` and `1.0`. Fails if the value of both clamped Alpha components are `0.0`.
Over<public>(CA1:color_alpha, CA2:color_alpha)<decides><reads>:color_alpha = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `半透明の赤を青の上に Over / 透明同士` → `redOverBlue=(0.500000,0.000000,0.500000,1.000000) clear=fail`

## 例
```verse
using { /Verse.org/Colors }

# 背景の上にかさねる。重なりの結果が無ければ前景をそのまま返す
Compose(Front:color_alpha, Back:color_alpha)<reads>:color_alpha =
    if (R := Over[Front, Back]) then R else Front
```
