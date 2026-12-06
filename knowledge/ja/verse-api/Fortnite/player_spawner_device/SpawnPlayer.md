# player_spawner_device.SpawnPlayer

> 要約: `Player`をこのデバイスからスポーンさせる。生存中のプレイヤーに対する挙動は`ShouldRespawnAlivePlayers`の設定で決まる。このデバイスがそのプレイヤーに有効なスポーン地点でない場合は、有効なスポーンデバイス、なければスカイダイブからリスポーンする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawn `Player` from this device.
# Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
# If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
SpawnPlayer<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
