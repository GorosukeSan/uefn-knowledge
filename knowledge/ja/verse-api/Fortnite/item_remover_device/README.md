# item_remover_device

> 要約: `agent` にインベントリのアイテムを落とさせる、または失わせるデバイス。たとえばダウン状態の `agent` に落とさせるといった使い方ができる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to cause `agent`s to drop or lose items from their inventory. For example, if an `agent` is *Down But Not Out*, they could drop items from their inventory, and other `agent`s could then pick up those items.
item_remover_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Remove](Remove.md) | Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*. |
