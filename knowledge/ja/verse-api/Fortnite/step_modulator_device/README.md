# step_modulator_device

> 要約: 別の Patchwork デバイスの設定を、時間をかけて段階的に変化させるデバイス。`patchwork_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/Patchwork`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Modify a setting on another Patchwork device in steps over time.
step_modulator_device<public> := class<concrete><final>(patchwork_device):
```
