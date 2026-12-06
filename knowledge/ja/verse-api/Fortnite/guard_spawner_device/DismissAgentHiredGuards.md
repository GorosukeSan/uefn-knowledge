# guard_spawner_device.DismissAgentHiredGuards

> 要約: agent が雇ったガードを解雇する（DismissedEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Dismisses all hired guards that were recruited by `Instigator`.
DismissAgentHiredGuards<public>(Instigator:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Hire(P) → DismissedEvent を購読して DismissAgentHiredGuards(P)` → `dismissedEvents=1 agents=1`

## 注意点
- 解雇の後も GetAgents の数は 1 のままだった。
