# barrier_device

> 要約: `agent` の移動や武器の射撃を通さない壁の領域を作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Creates an impenetrable zone that can block `agent` movement and weapon fire.
barrier_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddToIgnoreList](AddToIgnoreList.md) | Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to |
| [RemoveFromIgnoreList](RemoveFromIgnoreList.md) | Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or |
| [RemoveAllFromIgnoreList](RemoveAllFromIgnoreList.md) | Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignore |
