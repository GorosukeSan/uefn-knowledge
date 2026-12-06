# lock_device

> 要約: ドアの状態とアクセス可否をカスタマイズするデバイス。ドアが付いたアセットでのみ動作する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
lock_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Lock](Lock.md) | Locks the door. `Agent` is the instigator of the action. |
| [Unlock](Unlock.md) | Unlocks the door. `Agent` is the instigator of the action. |
| [ToggleLocked](ToggleLocked.md) | Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action. |
| [Open](Open.md) | Opens the door. `Agent` is the instigator of the action. |
| [Close](Close.md) | Closes the door. `Agent` is the instigator of the action. |
| [ToggleOpened](ToggleOpened.md) | Toggles between `Open` and `Close`. `Agent` is the instigator of the action. |
