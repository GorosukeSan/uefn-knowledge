# stat_powerup_device

> 要約: `agent` のスタットを増減させるパワーアップデバイス。`powerup_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to increase or decrease a stat for an `agent`.
stat_powerup_device<public> := class<concrete><final>(powerup_device):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMagnitude](SetMagnitude.md) | Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently |
| [GetMagnitude](GetMagnitude.md) | Returns the current *Magnitude* for the powerup. For the Stat Powerup, this is the value of the stat that the powerup wi |
