# npc_spawner_device.Reset

> 要約: スポーン数をリセットし、新しいバッチのキャラクターをスポーンできるようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the spawn count allowing spawning of a new batch of characters.
(/Fortnite.com/Devices/npc_spawner_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
