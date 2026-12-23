# array.RemoveElement

> 要約: 指定位置の要素を除いた新しい配列を返す。範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by removing the element at `IndexToRemove` from `Input`.
# Succeeds if `0 <= IndexToRemove <= Input.Length-1`.
(Input:[]t where t:type).RemoveElement<public>(IndexToRemove:int)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.RemoveElement(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RemoveElement[1] / RemoveElement[4]` → `i1=[10,30,20] i4=fail`

## 例
```verse
using { /Verse.org/Verse }

# 最後の要素を取り除く（空なら失敗）
DropLast(A:[]int)<decides><computes>:[]int = A.RemoveElement[A.Length - 1]
```
