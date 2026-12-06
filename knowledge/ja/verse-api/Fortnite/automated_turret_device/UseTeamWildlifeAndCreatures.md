# automated_turret_device.UseTeamWildlifeAndCreatures

> 要約: タレットを野生動物・クリーチャーのチームにする。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the turret to the Wildlife & Creatures team.
# * Only usable if `Possible Targets` is not set to `Everyone`.
UseTeamWildlifeAndCreatures<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UseTeamWildlifeAndCreatures → SetTeam(P) に戻す` → `no error`
