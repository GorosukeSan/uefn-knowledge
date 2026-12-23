# value.AsFloat

> 要約: value が数なら float を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve a float value or fail if value is not a json number
AsFloat<native><public>()<transacts><decides>:float
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `[1, 2.5, "x"] の各要素を AsFloat` → `1:1.000000 2.5:2.500000 x:fail`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (X := V.AsFloat[]):
        Print("ok")
    else:
        Print("型が違う")
```
