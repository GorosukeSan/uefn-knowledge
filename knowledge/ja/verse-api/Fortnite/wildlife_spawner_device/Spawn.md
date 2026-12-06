# wildlife_spawner_device.Spawn

> 要約: 野生動物を出す（数の上限を超えると古いものから消える）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated.
Spawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnedEvent を購読して Spawn → GetAgents の数` → `agents=0->1 spawnedEvents=1`
