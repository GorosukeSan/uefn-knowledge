# vehicle_mod_box_spawner_device.TryApplyModByAgent

> 要約: agent が乗っている車両に MOD を付ける。乗っていなければ失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply the mod at `Index` in the device's list to the vehicle that `Agent` is riding.
# * The first index in the list is `0` for Custom List Mod 1.
# * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
# * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, `Index` or `Agent` is invalid, or `Agent` is not riding a vehicle.
TryApplyModByAgent<public>(Index:int, Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `車に乗っていないプレイヤーで TryApplyModByAgent[0, P]` → `inVehicle=false apply=fail`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

tryapplymodbyagent_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.TryApplyModByAgent[0, Agent]):
            Print("MOD を付けた")
        else:
            Print("車に乗っていない")
```
