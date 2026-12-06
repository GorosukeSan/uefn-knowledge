# hive_stash_device.Reset

> 要約: ハイブスタッシュをリセットする。閉じて体力を全回復し、`ShouldPlayRescuedAnimation`・`CanBeDamaged`・`CanDropItems`・`InteractTextOverride`・`HiveStashStyle`を初期値に戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values.
# * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`.
# * The hive stash will not reset if the rescue animation is currently playing.
(/Fortnite.com/Devices/hive_stash_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
