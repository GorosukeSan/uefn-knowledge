# class_designer_device.IsOfClass

> 要約: `Agent` がこのデバイスで定義された *Class* に属していれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Is true if `Agent` is on *Class* defined by this device.
IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetClassMembers の数と IsOfClass(P)` → `members=1 isOfClass=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent` がこのデバイスで定義された *Class* に属していれば成功する（`<decides>`）。
isofclass_example := class(creative_device):
    @editable
    Target:class_designer_device = class_designer_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsOfClass[Agent]):
            Print("IsOfClass が成功した")
        else:
            Print("IsOfClass が失敗した")
```
