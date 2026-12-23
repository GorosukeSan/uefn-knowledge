# objective_device.SetHealth

> 要約: デバイスの現在の体力を設定するオーバーライド。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetHealth(最大の半分) / (最大 + 100) → GetHealth` → `max=100.000000 setHalf=50.000000 setOverMax=100.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

sethealth_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetHealth(50.0)
```
