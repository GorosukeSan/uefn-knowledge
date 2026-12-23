# value.AsInt

> 要約: value が整数なら int を返す。小数・文字列などでは失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve an integer value or fail if value is not a json number
AsInt<native><public>()<transacts><decides>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `[1, 2.5, "3", true, null, 1e3, 9999999999999] の各要素を AsInt` → `1:1 2.5:2 "3":fail true:fail 1e3:1000 big:9999999999999`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (N := V.AsInt[]):
        Print("ok")
    else:
        Print("型が違う")
```
