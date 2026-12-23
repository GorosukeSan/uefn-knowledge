# creative_prop.GetMass

> 要約: `creative_prop` の質量をキログラムで返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns a ‘creative_prop’s mass in kilograms.
GetMass<native><public>()<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `GetDynamic の既定・GetMass → 2m 上へ TeleportTo → SetDynamic(true) → GetDynamic と 1 秒で落ちた高さ` → `valid=1 dynamic0=0 mass=38.841908 set->dynamic=0 fell=0.000000`

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の質量をキログラムで返す。
getmass_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetMass()
        Print("GetMass の値: {Value}")
```
