# move_to_result
> 要約: 小道具や仕掛けの`MoveTo`が、目的地まで動けたかを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[creative_prop](../creative_prop/README.md)などの`MoveTo`は、動き終わるまで待ってからこの値を返します。`WillNotReachDestination`なら目的地に着いていないので、次の動きへ進む前に確かめます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Simulation }

OpenDoor(Door:creative_prop, OpenPosition:vector3, OpenRotation:rotation)<suspends>:void =
    Moved := Door.MoveTo(OpenPosition, OpenRotation, 1.0)
    if:
        Moved = move_to_result.WillNotReachDestination
        # 開ききらなかったので、開いた位置へ直接移す
        Door.TeleportTo[OpenPosition, OpenRotation]
    then:
        Print("直接開いた")
```

着けない理由は、この値からは分かりません。digestの案内どおり、UEFNのデバッグログを見ます。NPCの`NavigateTo`は別の型で結果を返します（[npc_actions_component](../npc_actions_component/README.md)）。

## 宣言
```verse
# Results for `MoveTo`.
move_to_result<public> := enum:
    # The destination has been reached.
    DestinationReached
    # The destination will not be reached. See debug log in UEFN for more info.
    WillNotReachDestination
```

## 値
| 値 | 説明 |
| --- | --- |
| `DestinationReached` | 目的地に着いた。 |
| `WillNotReachDestination` | 目的地に着けない。 |
