# fort_vehicle_seat

> 要約: 乗り物の席1つ分です。座っている人を調べたり、席を選んで座らせたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Vehicles`

## 使い方
[fort_vehicle](../fort_vehicle/README.md)の`GetSeats()`で受け取ります。次の例は、運転席以外の空いている席に座らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

# 空いている助手席が無ければ失敗する
SeatAsPassenger(Vehicle:fort_vehicle, Agent:agent)<transacts><decides>:void =
    FreeSeats := for:
        Seat : Vehicle.GetSeats()
        not Seat.IsDriverSeat[]
        not Seat.Occupant?
    do:
        Seat
    FreeSeats[0].SetOccupant[option{Agent}]
```

`AddAgent[]`は席を選べません。運転させたくない人を助手席に乗せたいときは、こちらを使います。

## 動きと注意点
- 同じ乗り物の別の席に座っている人を、そのまま`SetOccupant[]`で移すことはできませんでした（v44.00）。先に`SetOccupant[false]`か`RemoveAgent[]`で降ろします。
- `SetOccupant[false]`は、座っている人を降ろします。空いている席に呼ぶと失敗しました（v44.00）。

## 宣言
```verse
# Represents a seat in a `fort_vehicle`.
fort_vehicle_seat<native><public> := class<unique><epic_internal>:
    # Succeeds if this is a driver seat.
    IsDriverSeat<native><public>()<decides><reads>:void

    # The `agent` currently occupying this seat, if any.
    var<private> Occupant<public>:?agent

    # Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
    SetOccupant<native><public>(Value:?agent)<transacts><decides>:void

    # The `fort_vehicle` this seat belongs to.
    var<private> Vehicle<public>:fort_vehicle
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Occupant` | `?agent` | 座っている人。空いていれば`false` |
| `Vehicle` | `fort_vehicle` | この席がある乗り物 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsDriverSeat` | 運転席なら成功する |
| `SetOccupant` | 座らせる、または`false`で降ろす。人がいる席などでは失敗する |

## 関連
- [fort_vehicle](../fort_vehicle/README.md)
