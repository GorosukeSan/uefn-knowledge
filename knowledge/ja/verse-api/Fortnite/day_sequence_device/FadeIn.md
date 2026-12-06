# day_sequence_device.FadeIn

> 要約: `FadeSpeed` の速度でこのデバイスの視覚効果をフェードインする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Fades in this device's visual effects at the speed set by `FadeSpeed`.
FadeIn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
