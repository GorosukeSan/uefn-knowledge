# wildlife_spawner_device.DestroySpawner

> 要約: デバイスそのものを壊す（渡した agent が壊したことになる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys this device, marking `Agent` as the destroyer of the device.
DestroySpawner<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → DestroySpawner(P) → GetAgents の数、さらに Spawn` → `agentsAfterDestroy=2 afterSpawn=2`

## 注意点
- DestroySpawner の後に Spawn しても GetAgents の数は増えなかった。
