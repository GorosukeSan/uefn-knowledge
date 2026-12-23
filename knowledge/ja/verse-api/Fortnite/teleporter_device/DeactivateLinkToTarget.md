# teleporter_device.DeactivateLinkToTarget

> 要約: 有効なリンクを無効にする。現在の目的地のテレポーターは、エージェントをこの出発点へ戻せなくなる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
DeactivateLinkToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivateLinkToTarget → DeactivateLinkToTarget → ResetLinkToTarget` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivatelinktotarget_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        Device.DeactivateLinkToTarget()
```
