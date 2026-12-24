# AI（モジュール）

> 要約: NPCを動かすための型と関数が入ったモジュールです。行動のクラス、移動や攻撃、気付いた相手の情報、サイドキックがここにあります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## やりたいことから探す
| やりたいこと | 使う型 |
| --- | --- |
| NPCの行動を自分で書く | [npc_behavior](../npc_behavior/README.md) |
| 歩かせる、向きを変える、待たせる | [npc_actions_component](../npc_actions_component/README.md) |
| ガードに攻撃や見回りをさせる | [guard_actions_component](../guard_actions_component/README.md) |
| NPCが気付いた相手を調べる | [npc_awareness_component](../npc_awareness_component/README.md) |
| ガードの警戒の段階を調べる | [guard_awareness_component](../guard_awareness_component/README.md) |
| サイドキックの気分や反応を変える | [sidekick_component](../sidekick_component/README.md) |

## 使い方
`MakeNavigationTarget`は、位置や人を、NPCの目的地に変える関数です。人を渡すと、その人のいる場所へ向かいます。

次の例は、外のデバイスから、NPCに付けた行動のクラスを取り出して、付いていく相手を伝えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

follower_behavior := class(npc_behavior):
    var Leader:?agent = false

    OnBegin<override>()<suspends>:void =
        if (Actions := GetAgent[].GetComponent[npc_actions_component]):
            loop:
                if (Target := Leader?):
                    Actions.NavigateTo(MakeNavigationTarget(Target), ?ReachRadius := 200.0)
                Sleep(0.5)

# NPC に付いていく相手を伝える
SetLeader(Npc:agent, Leader:agent):void =
    if (Behavior := follower_behavior[Npc.GetNPCBehavior[]]):
        set Behavior.Leader = option{Leader}
```

`GetNPCBehavior[]`は、自分のクラスに型変換して使います。プレイヤーや、行動のクラスを設定していないNPCでは失敗します。NPCを出した直後にも、まだ取れないことがあります。そのときは少し待ってからもう一度呼びます。

## 関数
| 関数 | 説明 |
| --- | --- |
| `MakeNavigationTarget` | 位置（`/Verse.org`と`/UnrealEngine.com`のどちらの`vector3`でもよい）か`agent`から、目的地を作る |
| `GetNPCBehavior`（拡張） | NPCに設定した行動のクラスを返す |
| `GetNavigatable`（拡張） | 非推奨。`npc_actions_component`を使う |
| `GetFocusInterface`（拡張） | 非推奨。`npc_actions_component`を使う |
| `GetFortLeashable`（拡張） | 非推奨。`guard_actions_component`を使う |

## 関連
- [npc_spawner_device](../npc_spawner_device/README.md)
- [一番近いプレイヤーを追いかける](../../../uefn/06_Samples/ChasePlayer.md)
