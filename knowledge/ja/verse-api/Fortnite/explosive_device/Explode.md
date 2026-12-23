# explosive_device.Explode

> 要約: このデバイスを爆発させる。結果の `ExplodedEvent` に `Agent` を instigator として渡す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
Explode<public>(Agent:agent):void = external {}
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

# このデバイスを爆発させる。
explode_example := class(creative_device):
    @editable
    Target:explosive_device = explosive_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Explode(Agent)
```
