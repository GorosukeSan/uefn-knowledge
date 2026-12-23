# player_input.AddInputMapping

> 要約: 入力マッピングをプレイヤーに加え、その中の入力アクションがイベントを出すようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
# Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
AddInputMapping<native><public>(InputMapping:input_mapping):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UI.MenuNavigationMapping を 2 回 AddInputMapping → 入力なしで 0.3 秒の NextTab のイベント回数（最後に Remove）` → `added twice, 0.3s without input: begin=0 trigger=0 end=0`

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

Open(P:player):void =
    if (I := GetPlayerInput[P]):
        I.AddInputMapping(MenuNavigationMapping)

Close(P:player):void =
    if (I := GetPlayerInput[P]):
        I.RemoveInputMapping(MenuNavigationMapping)
```
