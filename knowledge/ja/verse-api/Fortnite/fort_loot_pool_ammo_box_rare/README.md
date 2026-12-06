# fort_loot_pool_ammo_box_rare

> 要約: 弾薬ボックスが変化する上位版、レアな弾薬ボックスのルートを抽選する `loot_pool`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/LootPools`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Rolls the loot of a rare Fortnite ammo box, the upgraded version an ammo box can spawn as.
fort_loot_pool_ammo_box_rare<public> := class<concrete><final>(loot_pool):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
