# spire_spike_device.Destroy

> 要約: スパイアスパイクを破壊する。ルートをドロップする。`Instigator` は破壊の発信元（`?agent`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
Destroy<public>(Instigator:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroy_example := class(creative_device):
    @editable
    Device:spire_spike_device = spire_spike_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が壊したことにする（ルートを落とす）。
        Device.Destroy(option{Agent})
```
