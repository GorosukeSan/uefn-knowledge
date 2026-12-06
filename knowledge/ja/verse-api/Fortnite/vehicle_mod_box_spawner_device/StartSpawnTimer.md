# vehicle_mod_box_spawner_device.StartSpawnTimer

> 要約: 箱を出すまでのタイマーを始める。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enabled.
StartSpawnTimer<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DespawnBox → タイマー 2 秒にして StartSpawnTimer → 0.5 秒後と 2.5 秒後` → `remainingAfter0.5s=1.499095 spawnedAt0.5s=false spawnedAt2.5s=true`
