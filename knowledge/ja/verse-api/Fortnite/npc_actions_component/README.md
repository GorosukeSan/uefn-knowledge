# npc_actions_component
> 要約: NPCを歩かせる、向きを変える、立ち止まらせるためのcomponentです。人型、ガード、動物のどのNPCでも使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
NPCの動作クラスから取り出して使います。2か所を行き来する見張りの例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

lookout_behavior := class(npc_behavior):
    @editable
    PointA:vector3 = vector3{}

    @editable
    PointB:vector3 = vector3{}

    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Actions := Npc.GetComponent[npc_actions_component]):
            loop:
                WalkTo(Actions, PointA)
                WalkTo(Actions, PointB)

    WalkTo(Actions:npc_actions_component, Goal:vector3)<suspends>:void =
        Target := MakeNavigationTarget(Goal)
        Walk := Actions.NavigateTo(Target, ?ReachRadius := 100.0)
        if (Walk.GetSuccess[]):
            # 着いたら3秒見張る
            Actions.Idle(?Duration := 3.0)
        else:
            Sleep(1.0)
```

`NavigateTo`は、着くか、あきらめるまで待ちます。失敗したときに待たずにやり直すと、着けない場所へ休みなく挑戦し続けるので、必ず間を空けます。

## 動きと注意点
### 行き先と結果
行き先は`MakeNavigationTarget`で、位置か`agent`から作ります。`?ReachRadius`に着いたとみなす距離、`?MovementType`に`movement_type.Running`などを渡せます。

戻り値は`result`です。成功は「着いた」か「途中まで着いた」の2つで、途中までが起こるのは`?AllowPartialPath := true`のときです。失敗の理由は、割り込まれた（`Interrupted`）、つかえた（`Blocked`）、道が無い（`Unreachable`）などです。

### Focusは終わらない
`Focus`は、何も指定しないと相手を見続け、呼び出しが返りません。向いた時点で次へ進みたいなら`?LockFocus := false`を付けます。「見ながら3秒待つ」のような動きは、`race`で`Sleep`と並べます。

### 速さ
`MovementSpeedMultiplier`で倍率を変えられます。0.5〜2の範囲に収められるので、それより遅い敵や速い敵は、NPCの定義の側で決めます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC AI actions management
npc_actions_component<native><public> := class<final_super><epic_internal>(component):
    # Return the current destination of the character.
    GetCurrentDestination<native><public>()<transacts><decides>:(/Verse.org/SpatialMath:)vector3

    # Navigate toward the specified navigation target.
    NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)

    var<private> DefaultMovementType<native><protected>:movement_type = external {}

    # Multiplier on the movement speed (value is clamped between 0.5 and 2).
    var MovementSpeedMultiplier<public>:float = external {}

    # Stop navigation.
    StopNavigation<native><public>():void

    # Stay idle for a specific duration.
    Idle<native><public>(?Duration:float = external {})<suspends>:void

    # Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position.
    Focus<native><public>(Location:(/Verse.org/SpatialMath:)vector3, ?LockFocus:logic = external {})<suspends>:void

    # Look at the specified Entity. If LockFocus is false, the action stops once the NPC is facing the entity.
    Focus<native><public>(Target:entity, ?LockFocus:logic = external {})<suspends>:void
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MovementSpeedMultiplier` | `float` | 移動の速さの倍率。0.5〜2。 |
| `DefaultMovementType` | `movement_type` | 移動方法を指定しないときの歩き方。派生クラスから読むだけ。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `NavigateTo` | 行き先まで歩き、結果を返す。 |
| `StopNavigation` | 移動をやめさせる。 |
| `GetCurrentDestination` | 今の行き先の位置を返す。無ければ失敗する。 |
| `Focus` | 位置かentityの方を向く。 |
| `Idle` | 指定した秒数だけ立ち止まる。 |

## 関連
- [NPCスポナーとNPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_actions_component（ガード専用）](../guard_actions_component/README.md)
