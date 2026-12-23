# fort_vehicle.SetFuelUsageBoosting

> 要約: ブースト中に1秒あたり消費する燃料の量を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Sets amount of fuel used per second while boosting.
SetFuelUsageBoosting<public>(Value:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetFuelUsageIdle(10) → 誰も乗らずに 1 秒 / プレイヤーを乗せて 1 秒 の燃料の減り → 元に戻す` → `empty1s=0.000000 occupied1s=0.000000` — スポナーの既定の設定のまま（燃料が減らない設定の可能性）。SetFuelRemaining は値を変えず、燃料も減らなかった。

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ブースト中に1秒あたり消費する燃料の量を設定する。
setfuelusageboosting_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Vehicle.SetFuelUsageBoosting(1.0)
```
