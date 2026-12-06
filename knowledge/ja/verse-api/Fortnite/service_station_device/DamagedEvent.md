# service_station_device.DamagedEvent

> 要約: `damageable` オブジェクトにダメージが与えられたときに通知されるイベント。`damage_result` を送る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when damage is applied to the `damageable` object.
DamagedEvent<override>():listenable(damage_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
