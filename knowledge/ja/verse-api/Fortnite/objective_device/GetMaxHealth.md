# objective_device.GetMaxHealth

> 要約: デバイスの最大体力を返すオーバーライド。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
GetMaxHealth<override>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- v44.00: `GetMaxHealth` → `100.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxhealth_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Print("最大体力 {Device.GetMaxHealth()}")
```
