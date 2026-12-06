# fort_loot_pool_ammo_box

> 要約: Fortnite の弾薬ボックスのルートを抽選する `loot_pool`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/LootPools`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Rolls the loot of a Fortnite ammo box.
fort_loot_pool_ammo_box<public> := class<concrete><final>(loot_pool):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
