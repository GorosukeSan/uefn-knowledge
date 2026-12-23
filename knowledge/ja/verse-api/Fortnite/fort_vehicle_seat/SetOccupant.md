# fort_vehicle_seat.SetOccupant

> 要約: `Agent`をこのシートに座らせようとする。座席が埋まっている、または座れない場合は失敗する（`<decides>`）。`false`を渡すと座っている`agent`を降ろす。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
SetOccupant<native><public>(Value:?agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `車の GetSeats の席ごとの IsDriverSeat・Occupant → 2 番目の席に SetOccupant(P) → GetVehicle・GetPassengers・GetDrivers → 運転席に SetOccupant(P) → SetOccupant(false)` → `seats=2 driverFlags=10 start occ=0 drv=0 pas=0 in=0 | seat2 ok=1 seatOcc=1 occ=1 drv=0 pas=1 in=1 | seat1 ok=0 seatOcc=0 occ=1 drv=0 pas=1 in=1 | clear ok=0 seatOcc=0 occ=1 in=1`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent`をこのシートに座らせようとする。座席が埋まっている、または座れない場合は失敗する（`<decides>`）。`false`を渡すと座っている`agent`を降ろす。
setoccupant_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
            Seat := Vehicle.GetSeats()[0]
        then:
            if (Seat.SetOccupant[false]):
                Print("SetOccupant が成功した")
            else:
                Print("SetOccupant が失敗した")
```
