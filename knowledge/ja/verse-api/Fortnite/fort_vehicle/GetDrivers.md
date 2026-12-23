# fort_vehicle.GetDrivers

> 要約: 乗り物の現在の運転手を`[]agent`で返す。通常は1人。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Returns an array with all the current drivers of the vehicle, which is usually a single agent.
GetDrivers<public>()<reads>:[]agent
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、車側の一覧とプレイヤー側の GetVehicle が一致）: `乗る前の一覧 → AddAgent[P] → 一覧とプレイヤーの GetVehicle → RemoveAgent[P] → 一覧と GetVehicle → AddAgent → RemoveAll → 元の位置へ` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 乗り物の現在の運転手を`[]agent`で返す。通常は1人。
getdrivers_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Agents := Vehicle.GetDrivers()
            Print("GetDrivers: {Agents.Length} 人")
```
