# value_setter_device

> 要約: トリガーされたとき別の Patchwork デバイスの設定値を変更するデバイス。`patchwork_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/Patchwork`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Modify a setting on another Patchwork device when triggered.
value_setter_device<public> := class<concrete><final>(patchwork_device):
```
