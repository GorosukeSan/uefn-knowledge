# supply_drop_spawner_device.Spawn

> 要約: まだスポーンしていなければ、サプライドロップをスポーンする。*Owning Team* は `Agent` のチームに設定される。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
Spawn<public>(Agent:agent):void = external {}

# Spawns a supply drop provided one hasn't already spawned.
Spawn<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
