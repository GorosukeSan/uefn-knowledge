# spire_spike_device.ChargeKnockback

> 要約: ノックバックのチャージタイマーを強制的に開始する。すでに動作中なら再始動する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Force begins the knockback charge timer. Will restart the charge timer if already active.
ChargeKnockback<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
