# navigatable.GetCurrentDestination

> 要約: キャラクターの現在の目的地を`vector3`で返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
# Return the current destination of the character
GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}`: 非推奨

## 注意点
- 非推奨：`npc_actions_component.GetCurrentDestination`を使う。
