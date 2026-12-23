# player_input.RemoveInputMapping

> 要約: 入力マッピングをプレイヤーから外し、その中の入力アクションがイベントを出さないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
# Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `加えていないマッピングを Remove → Add → Remove を 2 回（エラーにならないか）` → `removeWithoutAdd=done addThenRemoveTwice=done`

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Disable(Input:player_input, Mapping:input_mapping):void =
    Input.RemoveInputMapping(Mapping)
```
