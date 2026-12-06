# npc_spawner_device.Disable

> 要約: このデバイスを無効にする。*Despawn AIs When Disabled*が設定されていればキャラクターもデスポーンする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
