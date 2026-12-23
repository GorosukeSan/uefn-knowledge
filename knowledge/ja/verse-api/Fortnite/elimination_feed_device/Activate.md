# elimination_feed_device.Activate

> 要約: このデバイスを作動させる。`Agent` を実行の instigator とするオーバーロードと、引数なしのオーバーロードがある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates this device. `Agent` is used as the instigator of the action.
Activate<public>(Agent:agent):void = external {}

# Activates this device.
# Requires *Activated by Team / Class* be set to `All`.
Activate<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `Activate(P) → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを作動させる。
activate_example := class(creative_device):
    @editable
    Target:elimination_feed_device = elimination_feed_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Activate(Agent)
```
