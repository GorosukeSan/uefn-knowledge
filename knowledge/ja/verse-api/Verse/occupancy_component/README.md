# occupancy_component

> 要約: A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
occupancy_component<native><public> := class<final_super>(possessable_component, enableable):
    # Enable this, allowing it to be occupied.
    Enable<native><override>():void

    # Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
    Disable<native><override>():void

    # Succeeds if this is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # The entity currently occupying this component.
    var<private> Occupant<native><final><public>:?entity = external {}

    # Clear the occupant. No-op when unoccupied.
    Vacate<final><public>()<transacts>:void = external {}

    # Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
    Occupy<final><public>(NewOccupant:entity)<transacts><decides>:void = external {}

    # Reports whether this component can be occupied, i.e. not disabled or already occupied.
    CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}

    # Fires when an occupant takes this. Payload is (this component, the occupant entity).
    OccupiedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}

    # Fires when an occupant leaves. Payload is (this component, the former occupant entity).
    VacatedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Occupant` | `var<private> Occupant<native><final><public>:?entity = external {}` | The entity currently occupying this component. |
| `OccupiedEvent` | `OccupiedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}` | Fires when an occupant takes this. Payload is (this component, the occupant entity). |
| `VacatedEvent` | `VacatedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}` | Fires when an occupant leaves. Payload is (this component, the former occupant entity). |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable this, allowing it to be occupied. |
| [Disable](Disable.md) | Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone. |
| [IsEnabled](IsEnabled.md) | Succeeds if this is enabled, fails if it's disabled. |
| [Vacate](Vacate.md) | Clear the occupant. No-op when unoccupied. |
| [Occupy](Occupy.md) | Occupies this with NewOccupant. Fails if this this component is disabled, already occupied. |
| [CanOccupy](CanOccupy.md) | Reports whether this component can be occupied, i.e. not disabled or already occupied. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OccupiedEvent / VacatedEvent を Subscribe して Occupy → Vacate（届いた回数と相手）` → `occupied=1 sameComp=t vacated=1 sameComp=t`

## 仕様
- 実機: `OccupiedEvent` / `VacatedEvent` を `Subscribe` して `Occupy` → `Vacate` すると、それぞれ 1 回、相手の component は自分自身だった（`occupied=1 sameComp=t vacated=1 sameComp=t`）。
