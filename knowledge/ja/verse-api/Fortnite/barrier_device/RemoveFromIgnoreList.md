# barrier_device.RemoveFromIgnoreList

> 要約: 無視リストから `Agent` を外す。無視対象のチームやクラスに属していれば引き続き無視される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or of an ignored class.
RemoveFromIgnoreList<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddToIgnoreList(P) → RemoveFromIgnoreList(P) → RemoveAllFromIgnoreList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 無視リストから `Agent` を外す。無視対象のチームやクラスに属していれば引き続き無視される。
removefromignorelist_example := class(creative_device):
    @editable
    Target:barrier_device = barrier_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFromIgnoreList(Agent)
```
