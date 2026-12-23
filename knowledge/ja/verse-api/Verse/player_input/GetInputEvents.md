# player_input.GetInputEvents

> 要約: 入力アクションの input_events（BeginDetect / Trigger / EndDetect などのイベント）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
# Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on clients.
GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):input_events(t)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `マッピングを加えずに同じアクションの GetInputEvents を 2 回取り、それぞれ購読して 0.2 秒` → `subscribed twice without mapping: first(begin=0 trigger=0 end=0) second(begin=0 trigger=0 end=0)`

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

OnNextTab(P:tuple(player, logic)):void =
    Print("next tab")

Watch(P:player):void =
    if (I := GetPlayerInput[P]):
        I.AddInputMapping(MenuNavigationMapping)
        I.GetInputEvents(NextTab).TriggerActivationEvent.Subscribe(OnNextTab)
```
