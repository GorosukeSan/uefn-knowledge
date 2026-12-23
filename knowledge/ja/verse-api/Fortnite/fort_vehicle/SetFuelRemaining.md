# fort_vehicle.SetFuelRemaining

> 要約: 残り燃料を設定する。0.0から最大燃料容量の範囲に収められる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
SetFuelRemaining<public>(Amount:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetFuelCapacity・GetFuelRemaining → SetFuelRemaining(半分)・(-5)・(容量の 2 倍) → 読み返し → 戻す` → `cap=100.000000 fuel0=100.000000 half=100.000000 neg=100.000000 double=100.000000` — スポナーの既定の設定のまま（燃料が減らない設定の可能性）。SetFuelRemaining は値を変えず、燃料も減らなかった。

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 残り燃料を設定する。0.0から最大燃料容量の範囲に収められる。
setfuelremaining_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Vehicle.SetFuelRemaining(20.0)
```
