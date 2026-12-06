# advanced_storm_controller_device

> 要約: 最大50フェーズのバトルロイヤル風ストームを制御するデバイス。`storm_controller_device` を継承する。`basic_storm_controller_device` と違い複数フェーズを生成できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to control a Battle Royale-style storm with up to 50 phases.
# 
# Like `basic_storm_controller_device`s, you can use this storm to keep players inside a playable area, but unlike the `basic_storm_controller_device`, this device generates multiple storm phases. When used in conjunction with `advanced_storm_beacon_device`s, you can customize each phase of the storm by applying one or more beacons and setting customization options for the specific phase you assign to that beacon.
advanced_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```
