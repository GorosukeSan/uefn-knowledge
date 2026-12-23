# item_remover_device.Remove

> 要約: `Agent`のインベントリからアイテムを取り除く。取り除く対象は*Affected Items*で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
Remove<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Remove(P)（既定の設定。インベントリの中身は消える可能性があるので最後）→ Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent`のインベントリからアイテムを取り除く。取り除く対象は*Affected Items*で設定する。
remove_example := class(creative_device):
    @editable
    Target:item_remover_device = item_remover_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Remove(Agent)
```
