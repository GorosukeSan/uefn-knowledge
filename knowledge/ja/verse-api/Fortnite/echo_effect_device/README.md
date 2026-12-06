# echo_effect_device

> 要約: Patchwork のオーディオ入力にエコーエフェクトをかけるデバイス。`patchwork_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/Patchwork`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Apply an echo effect to Patchwork audio inputs.
echo_effect_device<public> := class<concrete><final>(patchwork_device):
```
