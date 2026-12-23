# array

> 要約: 要素の並び。範囲外の添字は失敗し、+ でつなげられる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# 組み込み型 array
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Slice](Slice.md)（拡張） | Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`. Fails unless `0 <= StartIndex <= Stop |
| [Insert](Insert.md)（拡張） | Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `I |
| [RemoveElement](RemoveElement.md)（拡張） | Makes an `array` by removing the element at `IndexToRemove` from `Input`. Succeeds if `0 <= IndexToRemove <= Input.Lengt |
| [RemoveFirstElement](RemoveFirstElement.md)（拡張） | Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`. Fails if `Input |
| [RemoveAllElements](RemoveAllElements.md)（拡張） | Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`. |
| [ReplaceElement](ReplaceElement.md)（拡張） | Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`. Succeeds if `0 <= |
| [ReplaceFirstElement](ReplaceFirstElement.md)（拡張） | Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` |
| [ReplaceAllElements](ReplaceAllElements.md)（拡張） | Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`. |
| [ReplaceAll](ReplaceAll.md)（拡張） | Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`. When |
| [Remove](Remove.md)（拡張） | Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`. Succeeds if `0 <= StartIndex <= Stop |
| [Find](Find.md)（拡張） | Returns the first index whose element in `Input` equals `ElementToFind`. Fails if ElementToFind does not exist in the ar |
| [Last](Last.md)（拡張） | Returns the last element in `Input` if one exists. Fails if `Input.Length = 0`. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `配列の Length・添字 2 / 3 / -1・+・Slice[1,3]` → `len=3 at2=30 at3=fail atNeg=fail concat=4 slice=2`

## 仕様

## 例
```verse
using { /Verse.org/Verse }

# 先頭を取り除いて末尾に足す（失敗しうる操作の連鎖は全体が 1 つの失敗になる）
Rotate(A:[]int)<computes><decides>:[]int =
    First := A[0]
    Rest := A.RemoveElement[0]
    Rest + array{First}
```
