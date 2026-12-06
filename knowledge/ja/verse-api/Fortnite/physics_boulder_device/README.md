# physics_boulder_device

> 要約: 外れ落ちて `agent`・乗り物・クリーチャー・構造物にダメージを与える物理ボルダーのデバイス。`physics_object_base_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
physics_boulder_device<public> := class<concrete><final>(physics_object_base_device):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BalancedBoulderSpawnedEvent` | `BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is spawned on the base. |
| `BalancedBoulderDestroyedEvent` | `BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is destroyed. |
| `BaseDestroyedEvent` | `BaseDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the base of the boulder is destroyed. |
| `RollingBoulderDestroyedEvent` | `RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the rolling boulder is destroyed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [DestroyBase](DestroyBase.md) | Destroys the boulder's base. |
| [ReleaseRollingBoulder](ReleaseRollingBoulder.md) | Releases the boulder sitting on the base, if there is one. |
| [DestroyRollingBoulder](DestroyRollingBoulder.md) | Destroys the current rolling boulder. |
