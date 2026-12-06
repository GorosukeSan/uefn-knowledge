# wildlife_spawner_device.Ride

> 要約: agent をいちばん近い野生動物の所へ移して乗せる（RiddenEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
Ride<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Ride(P) → RiddenEvent、Dismount(P) → DismountedEvent` → `riddenEvents=0 dismountedEvents=0 canRide=false`

## 注意点
- canRide が false の配置では RiddenEvent は出なかった。
