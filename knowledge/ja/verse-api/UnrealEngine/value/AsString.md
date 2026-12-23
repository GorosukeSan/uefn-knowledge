# value.AsString

> 要約: value が文字列なら string を返す。エスケープも解釈する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Retrieve an object value or fail if value is not a string
AsString<native><public>()<transacts><decides>:string
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `["a\nb", "\u3042", 1] を AsString` → `esc=len3 unicode=あ num=fail`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (Text := V.AsString[]):
        Print("ok")
    else:
        Print("型が違う")
```
