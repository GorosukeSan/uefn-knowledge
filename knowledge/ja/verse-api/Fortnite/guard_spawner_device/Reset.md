# guard_spawner_device.Reset

> 要約: デバイスを初期状態に戻す（出した数の数えなど）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the spawn count allowing spawning of a new batch of guards.
(/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Reset → GetAgents の数` → `agentsAfterReset=1`

## 注意点
- Spawn の後に Reset しても、GetAgents の数は 1 のままだった。
