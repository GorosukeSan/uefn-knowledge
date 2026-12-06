# fort_character.GetFocusInterface

> 要約: 指定したキャラクターの `focus_interface` を返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
# Get the focus_interface interface for the specified character.
(InCharacter:fort_character).GetFocusInterface<public>()<transacts><decides>:focus_interface = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `npc_actions_component` instead."}`: 非推奨
- 拡張関数: `fort_character` の値に対して `X.GetFocusInterface(...)` と呼ぶ

## 注意点
- 非推奨。`npc_actions_component` を使う
