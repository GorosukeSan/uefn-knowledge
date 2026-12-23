# value.AsArray

> 要約: value が配列なら []value を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve an array value or fail if value is not a json array
AsArray<native><public>()<transacts><decides>:[]value
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `[1, [2,3], {}] の長さ・入れ子・{} を AsArray` → `len=3 nested=2 objAsArray=fail`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (Items := V.AsArray[]):
        Print("ok")
    else:
        Print("型が違う")
```
