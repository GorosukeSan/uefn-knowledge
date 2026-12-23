# array

> Summary: array
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# 組み込み型 array
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Slice](Slice.md) (extension) | Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`. Fails unless `0 <= StartIndex <= Stop |
| [Insert](Insert.md) (extension) | Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `I |
| [RemoveElement](RemoveElement.md) (extension) | Makes an `array` by removing the element at `IndexToRemove` from `Input`. Succeeds if `0 <= IndexToRemove <= Input.Lengt |
| [RemoveFirstElement](RemoveFirstElement.md) (extension) | Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`. Fails if `Input |
| [RemoveAllElements](RemoveAllElements.md) (extension) | Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`. |
| [ReplaceElement](ReplaceElement.md) (extension) | Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`. Succeeds if `0 <= |
| [ReplaceFirstElement](ReplaceFirstElement.md) (extension) | Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` |
| [ReplaceAllElements](ReplaceAllElements.md) (extension) | Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`. |
| [ReplaceAll](ReplaceAll.md) (extension) | Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`. When |
| [Remove](Remove.md) (extension) | Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`. Succeeds if `0 <= StartIndex <= Stop |
| [Find](Find.md) (extension) | Returns the first index whose element in `Input` equals `ElementToFind`. Fails if ElementToFind does not exist in the ar |
| [Last](Last.md) (extension) | Returns the last element in `Input` if one exists. Fails if `Input.Length = 0`. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Array Length, indices 2 / 3 / -1, +, Slice[1,3]` → `len=3 at2=30 at3=fail atNeg=fail concat=4 slice=2`

## Specification

## Example
```verse
using { /Verse.org/Verse }

# 先頭を取り除いて末尾に足す（失敗しうる操作の連鎖は全体が 1 つの失敗になる）
Rotate(A:[]int)<computes><decides>:[]int =
    First := A[0]
    Rest := A.RemoveElement[0]
    Rest + array{First}
```
