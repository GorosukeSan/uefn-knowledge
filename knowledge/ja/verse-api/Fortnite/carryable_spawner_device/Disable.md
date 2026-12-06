# carryable_spawner_device.Disable

> 要約: このデバイスを無効にし、入力の待ち受けとイベント送信を止める。無効の間、存在するキャリアブルはスポーン解除される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device, preventing it from listening for inputs and sending events.
# When disabled, the carryable is unspawned, if it exists.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
