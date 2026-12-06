# spire_spike_device.Spawn

> 要約: スパイアスパイクをスポーンする。`CurrentHealth` を最大体力へ戻し、動作中のタイマーもリセットする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawn the Spire Spike. Resets CurrentHealth back to max health. Resets any timers currently active.
Spawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
