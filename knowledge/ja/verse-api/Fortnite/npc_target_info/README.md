# npc_target_info

> 要約: NPCが気付いた相手1人分の情報です。相手がだれか、今見えているか、敵か味方か、最後にいた場所が分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[npc_awareness_component](../npc_awareness_component/README.md)から受け取ります。次の例は、見えている敵のうち、いちばん近い相手を選びます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Teams }
using { /Verse.org/SpatialMath }

# 見えている敵がいなければ失敗する
NearestVisibleEnemy(Awareness:npc_awareness_component, From:vector3)<transacts><decides>:npc_target_info =
    var Nearest:?npc_target_info = false
    var NearestDistance:float = Inf
    for:
        Info : Awareness.DetectedTargets
        Info.HasLineOfSight?
        Info.Attitude = team_attitude.Hostile
        TargetDistance := Distance(From, Info.LastKnownPosition)
        TargetDistance < NearestDistance
    do:
        set Nearest = option{Info}
        set NearestDistance = TargetDistance
    Nearest?
```

`HasLineOfSight`が`false`でも、一覧からすぐには消えません。物陰に隠れた相手を探しに行かせるなら、`LastKnownPosition`を目的地にします。

## 動きと注意点
中身は、後から書き換わります。変わったことを知りたいときは`OnUpdateEvent`にサブスクライブします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Information about a perceived target.
npc_target_info<native><public> := class<epic_internal>:
    # The entity that was detected.
    Target<native><public>:entity

    # True if the target can be seen.
    var<private> HasLineOfSight<native><public>:logic

    # Attitude toward this target.
    var<private> Attitude<native><public>:team_attitude

    # Last known position of this target.
    var<private> LastKnownPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    OnUpdateEvent<native><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Target` | `entity` | 気付いた相手 |
| `HasLineOfSight` | `logic` | 今見えていれば`true` |
| `Attitude` | `team_attitude` | 味方・中立・敵のどれか |
| `LastKnownPosition` | `vector3` | 最後に分かった位置 |
| `OnUpdateEvent` | `listenable(tuple())` | 情報が変わった |

## 関連
- [npc_awareness_component](../npc_awareness_component/README.md)
- [team_attitude](../team_attitude/README.md)
