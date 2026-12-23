# fort_vehicle_seat

> 要約: `fort_vehicle` の座席を表す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Occupant` | `var<private> Occupant<public>:?agent` | The `agent` currently occupying this seat, if any. |
| `Vehicle` | `var<private> Vehicle<public>:fort_vehicle` | The `fort_vehicle` this seat belongs to. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsDriverSeat](IsDriverSeat.md) | Succeeds if this is a driver seat. |
| [SetOccupant](SetOccupant.md) | Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupa |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
