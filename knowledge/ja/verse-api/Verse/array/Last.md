# array.Last

> 要約: 最後の要素（OffsetFromLast を渡すと後ろから数えた位置）を返す。空・範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Returns the last element in `Input` if one exists.
# Fails if `Input.Length = 0`.
(Input:[]t where t:type).Last<public>()<computes><decides>:t = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the element at the position `OffsetFromLast` before the last element of `Input`.
# Fails if Input.Length <= OffsetFromLast, or if OffsetFromLast is negative.
(Input:[]t where t:type).Last<public>(OffsetFromLast:int)<computes><decides>:t = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `array` の値に対して `X.Last(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Last[] / Last[1] / Last[4] / 空配列の Last[]` → `last=20 off1=30 off4=fail empty=fail`

## 例
```verse
using { /Verse.org/Verse }

LastOr(A:[]int, Default:int)<computes>:int =
    if (L := A.Last[]) then L else Default
```
