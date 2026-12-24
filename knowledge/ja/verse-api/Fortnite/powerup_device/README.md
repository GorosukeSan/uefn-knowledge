# powerup_device

> 要約: `ItemPickedUpEvent` など共通のイベントを持つ、パワーアップデバイスの基底クラス。`creative_device_base` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for various powerup devices offering common events like `ItemPickedUpEvent`.
powerup_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when the powerup is picked up by an `agent`.
    # Sends the `agent` that picked up the powerup.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Spawns the powerup into the experience so users can interact with it.
    Spawn<public>():void = external {}

    # Despawns this powerup from the experience.
    Despawn<public>():void = external {}

    # Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    SetDuration<public>(Time:float):void = external {}

    # Returns the *Duration* that this powerup will be active for on any player it is applied to.
    GetDuration<public>()<transacts>:float = external {}

    # If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
    # Returns -1.0 if the effect has an infinite duration.
    # Returns 0.0 if the `Agent` does not have the effect applied.
    GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}

    # Returns the `Agent` has the powerup's effect (or another of the same type) applied to them.
    HasEffect<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the powerup is currently spawned.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # Grants this powerup to `Agent`.
    Pickup<public>(Agent:agent):void = external {}

    # Grants this powerup without an agent reference.
    # Requires *Apply To* set to *All Players*.
    Pickup<public>():void = external {}

    @available {MinUploadedAtFNVersion := 4120}
    # Removes the powerup effect from `Agent`.
    Clear<public>(Agent:agent):void = external {}

    # Removes the powerup effect without an agent reference.
    # Requires *Apply To* set to *All Players*.
    ClearForAll<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | powerup が `agent` に拾われたときに通知する。powerup を拾った `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Spawn` | パワーアップを体験内にスポーンさせ、ユーザーが触れられるようにする。 |
| `Despawn` | このパワーアップを体験からデスポーンさせる。 |
| `SetDuration` | このパワーアップの*Duration*を更新する。デバイスで定義された最小値・最大値の範囲に収められ、すでに適用中の効果には反映されない。 |
| `GetDuration` | このパワーアップが適用されたプレイヤーに対して有効な時間*Duration*を返す。 |
| `GetRemainingTime` | `Agent`に効果が適用されていれば、その残り時間を返す。効果が無期限なら-1.0、`Agent`に効果がなければ0.0を返す。 |
| `HasEffect` | `Agent`にこのパワーアップの効果（または同じ種類の別の効果）が適用されていれば成功する（`<decides>`）。 |
| `IsSpawned` | パワーアップが現在スポーンしていれば成功する（`<decides>`）。 |
| `Pickup` | このパワーアップを`Agent`に付与する。`Agent`なしのオーバーロードもある。 |
| `Clear` | `Agent`からパワーアップ効果を取り除く。 |
| [ClearForAll](ClearForAll.md) | エージェントを指定せずにパワーアップ効果を取り除く。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
