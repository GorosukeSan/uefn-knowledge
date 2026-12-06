# fort_character.CrouchedEvent

> 要約: `fort_character` のしゃがみ状態が変わったときに通知される。`fort_character` としゃがんでいるかを示す `logic` のタプルを送る `listenable`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when this `fort_character` changes crouch state.
# Sends `tuple` payload:
# - 0: the `fort_character` that changed crouch states.
# - 1: `true` if the character is crouching. `false` if the character is not crouching.
CrouchedEvent<public>():listenable(tuple(fort_character, logic))
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
