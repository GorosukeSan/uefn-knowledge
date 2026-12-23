# player.IsActive

> 要約: プレイヤーがゲームに参加中なら成功（weak_map のキーに使える状態）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
IsActive<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `参加中のプレイヤーで IsActive[]` → `active`

## 仕様
- NPC の agent や、すでに抜けたプレイヤーに対しては失敗する（digest の説明: 「joined the game and not yet left」）。

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

IsJoined(P:player):logic =
    if (P.IsActive[]):
        return true
    false
```
