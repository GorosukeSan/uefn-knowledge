# explosive_device.Reset

> 要約: このデバイスをリセットする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets this device.
(/Fortnite.com/Devices/explosive_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Hide → Show → Explode(P) → 1 秒 → ExplodedEvent → Reset → Explode(P) → 1 秒 → ExplodedEvent の回数` → `first=1 secondWithoutReset=1 afterReset=2`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスをリセットする。
reset_example := class(creative_device):
    @editable
    Target:explosive_device = explosive_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
