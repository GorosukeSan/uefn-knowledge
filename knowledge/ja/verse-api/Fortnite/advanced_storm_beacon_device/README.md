# advanced_storm_beacon_device

> 要約: `advanced_storm_controller_device` と組み合わせ、ストームの各フェーズを個別に調整するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
advanced_storm_beacon_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [TeleportTo](TeleportTo.md) | Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`. Existing storms will not target |
| [MoveTo](MoveTo.md) | Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds. |
