# value.AsNull

> 要約: value が null なら成功。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve an object value or fail if value is not null
AsNull<native><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- v44.00: `[null, 0] の各要素を AsNull` → `null:ok 0:fail`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

IsNull(V:value)<transacts>:logic =
    if (V.AsNull[]):
        true
    else:
        false
```
