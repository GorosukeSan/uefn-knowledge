# array.RemoveElement

> Summary: Makes an `array` by removing the element at `IndexToRemove` from `Input`. Succeeds if `0 <= IndexToRemove <= Input.Length-1`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by removing the element at `IndexToRemove` from `Input`.
# Succeeds if `0 <= IndexToRemove <= Input.Length-1`.
(Input:[]t where t:type).RemoveElement<public>(IndexToRemove:int)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.RemoveElement(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveElement[1] / RemoveElement[4]` → `i1=[10,30,20] i4=fail`

## Example
```verse
using { /Verse.org/Verse }

# 最後の要素を取り除く（空なら失敗）
DropLast(A:[]int)<decides><computes>:[]int = A.RemoveElement[A.Length - 1]
```
