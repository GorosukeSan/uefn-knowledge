# item_granter_device.ClearSaveData

> 要約: `Agent`の保存データを消去し、オフライン中にアイテムを受け取れないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Offline* is set to *Yes*.
ClearSaveData<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ClearSaveData(P)（Grant While Offline は既定のまま）を呼んで戻るか` → `clearSaveData=returned items=16`

## 注意点
- *Grant While Offline*が*Yes*のときだけ機能する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent`の保存データを消去し、オフライン中にアイテムを受け取れないようにする。
clearsavedata_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ClearSaveData(Agent)
```
