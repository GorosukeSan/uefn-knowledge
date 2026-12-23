# basic_storm_controller_device

> 要約: 単一フェーズのストームを作り、基本的な挙動を制御する簡易ストームデバイス。複数フェーズは `advanced_storm_controller_device` を使う。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A simplified storm device that provides a way to create a single-phase storm and control its basic behaviors.
# To control multiple phases of the storm see `advanced_storm_controller_device`.
basic_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```

## 実機での挙動
<!-- CHK:BEGIN -->
