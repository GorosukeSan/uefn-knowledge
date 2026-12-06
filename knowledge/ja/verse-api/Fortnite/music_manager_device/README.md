# music_manager_device

> 要約: Patchwork デバイスが従う共通のテンポ・キー・タイムラインを提供するデバイス。`patchwork_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/Patchwork`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Provides a shared tempo, key, and timeline for Patchwork devices to follow.
music_manager_device<public> := class<concrete><final>(patchwork_device):
```
