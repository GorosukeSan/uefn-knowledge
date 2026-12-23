# objective_device.ActivateObjectivePulse

> 要約: `Agent`の位置から、このデバイスの方向を指す目標パルスを起動する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates an objective pulse at `Agent`'s location pointing toward this device.
ActivateObjectivePulse<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivateObjectivePulse(P)` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

activateobjectivepulse_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の位置から目標へ向かうパルスを出す。
        Device.ActivateObjectivePulse(Agent)
```
