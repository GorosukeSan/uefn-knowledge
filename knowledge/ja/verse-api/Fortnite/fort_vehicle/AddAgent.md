# fort_vehicle.AddAgent

> 要約: `InAgent`を`fort_vehicle`に乗せようとする。空席がない場合など乗せられないときは失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in the vehicle, the operation fails.
AddAgent<public>(InAgent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、車側の一覧とプレイヤー側の GetVehicle が一致）: `乗る前の一覧 → AddAgent[P] → 一覧とプレイヤーの GetVehicle → RemoveAgent[P] → 一覧と GetVehicle → AddAgent → RemoveAll → 元の位置へ` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `InAgent`を`fort_vehicle`に乗せようとする。空席がない場合など乗せられないときは失敗する（`<decides>`）。
addagent_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.AddAgent[Agent]):
                Print("AddAgent が成功した")
            else:
                Print("AddAgent が失敗した")
```
