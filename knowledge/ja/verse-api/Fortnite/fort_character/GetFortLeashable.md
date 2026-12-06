# fort_character.GetFortLeashable

> 要約: 指定したキャラクターの現在の `fort_leashable` インターフェースを返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
# Get the current fort_leashable interface for the specified character.
(InCharacter:fort_character).GetFortLeashable<public>()<transacts><decides>:fort_leashable = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `guard_actions_component` instead."}`: 非推奨
- 拡張関数: `fort_character` の値に対して `X.GetFortLeashable(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーのキャラクターで GetFortLeashable / GetFocusInterface / GetNavigatable` → `leashable=fail focus=fail navigatable=fail`

## 注意点
- 非推奨。`guard_actions_component` を使う
