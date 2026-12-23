# value.AsObject

> 要約: value がオブジェクトなら [string]value の map を返す。違えば失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve an object value or fail if value is not a json object
AsObject<native><public>()<transacts><decides>:[string]value
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `{"a":1,"b":"s"} を AsObject → a を AsInt、b を AsString` → `keys=2 a=1 b=s`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (Fields := V.AsObject[]):
        Print("ok")
    else:
        Print("型が違う")
```
