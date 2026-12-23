# fort_vehicle_seat.IsDriverSeat

> 要約: このシートが運転席なら成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Succeeds if this is a driver seat.
IsDriverSeat<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `車の GetSeats の席ごとの IsDriverSeat・Occupant → 2 番目の席に SetOccupant(P) → GetVehicle・GetPassengers・GetDrivers → 運転席に SetOccupant(P) → SetOccupant(false)` → `seats=2 driverFlags=10 start occ=0 drv=0 pas=0 in=0 | seat2 ok=1 seatOcc=1 occ=1 drv=0 pas=1 in=1 | seat1 ok=0 seatOcc=0 occ=1 drv=0 pas=1 in=1 | clear ok=0 seatOcc=0 occ=1 in=1`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このシートが運転席なら成功する（`<decides>`）。
isdriverseat_example := class(creative_device):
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
            if (Seat.IsDriverSeat[]):
                Print("IsDriverSeat が成功した")
            else:
                Print("IsDriverSeat が失敗した")
```
