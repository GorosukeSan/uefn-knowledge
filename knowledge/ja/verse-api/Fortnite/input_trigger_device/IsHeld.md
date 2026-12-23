# input_trigger_device.IsHeld

> 要約: `Agent`が現在その入力を押し続けていれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if `Agent` is currently holding the input.
IsHeld<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable（入力なし）` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent`が現在その入力を押し続けていれば成功する（`<decides>`）。
isheld_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsHeld[Agent]):
            Print("IsHeld が成功した")
        else:
            Print("IsHeld が失敗した")
```
