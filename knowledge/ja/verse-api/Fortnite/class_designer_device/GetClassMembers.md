# class_designer_device.GetClassMembers

> 要約: このデバイスで定義された *Class* に現在属する `agent` の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently of *Class* defined by this device.
GetClassMembers<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetClassMembers の数と IsOfClass(P)` → `members=1 isOfClass=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスで定義された *Class* に現在属する `agent` の配列を返す。
getclassmembers_example := class(creative_device):
    @editable
    Target:class_designer_device = class_designer_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetClassMembers()
        Print("GetClassMembers: {Agents.Length} 人")
```
