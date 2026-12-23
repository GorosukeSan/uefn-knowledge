# JSON.Parse

> 要約: JSON の文字列を value にする。JSON として読めなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
```verse
# Parse a JSON string returning a value with its contents
Parse<native><public>(JSONString:string)<transacts><decides>:value
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Parse の正しい JSON / 壊れた JSON / 空文字` → `obj=ok bad=fail empty=fail`

## 例
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Load(Text:string)<transacts>:void =
    if (Root := Parse[Text], Fields := Root.AsObject[], Name := Fields["name"].AsString[]):
        Print("name: {Name}")
    else:
        Print("JSON を読めなかった")
```
