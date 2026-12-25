# guard_actions_component
> 要約: ガードのNPCに、攻撃、しゃがみ、ジャンプ、うろつきなどをさせるcomponentです。移動は[npc_actions_component](../npc_actions_component/README.md)から引き継いでいます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
ガード種のNPC専用です。Custom種のNPCで呼んでもエラーは出ず、ただ動きません。動かないときは、最初にNPCの定義の種類を確かめてください。

## 使い方
持ち場の中をうろつき、敵に気付いたら近づいて攻撃するガードです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

post_guard_behavior := class(npc_behavior):
    # 持ち場の半径（cm）
    @editable
    PostRadius:float = 1000.0

    OnBegin<override>()<suspends>:void =
        if:
            Npc := GetAgent[]
            Actions := Npc.GetComponent[guard_actions_component]
            Awareness := Npc.GetComponent[guard_awareness_component]
        then:
            Post := Npc.GetGlobalTransform().Translation
            Actions.Tether(Post, PostRadius)
            loop:
                # 気付いている相手がいなければ、気付くまでうろつく
                if (Threat := Awareness.PrimaryThreat?):
                    Fight(Actions, Threat.Target)
                else:
                    race:
                        Awareness.PrimaryThreatChangeEvent.Await()
                        Actions.RoamAround()
                Sleep(0.5)

    Fight(Actions:guard_actions_component, Enemy:entity)<suspends>:void =
        Approach := Actions.MoveInRangeToAttack()
        if (Approach.GetSuccess[]):
            Actions.Attack(Enemy)
```

`RoamAround`と`Attack`は、終わるまで返りません。`race`で「敵に気付いた」と並べておくと、気付いた時点でうろつきが打ち切られます。

## 動きと注意点
### うろつく前に必ずつなぐ
`RoamAround`には範囲の指定がありません。先に`Tether`で中心と半径（cm）を決めておかないと、どこまでも歩いていきます。

### 攻撃できるのは、気付いている相手だけ
`Attack`は、相手をまだ検知していないと失敗します。そのときに`MoveInRangeToAttack`を呼んでも、こちらは「今のターゲット」へ近づく関数なので、ターゲットがいなければ同じように失敗します。`NavigateTo`で近づいて、気付かせてからにします。

### 結果の読み方
どの動きも`result(void, ai_action_error_type)`を返し、失敗の理由は、実行中の失敗、取り消し、開始できなかった、の3つです。`Crouch`は自分からは終わらないので、`race`で時間を区切るか、`StandUp`で立たせます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guards AI actions management
guard_actions_component<native><public> := class<final_super><epic_internal>(npc_actions_component):
    # Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere.
    RoamAround<native><public>(?MovementType:movement_type = external {})<suspends>:result(void, ai_action_error_type)

    # Move in range to attack the current target.
    MoveInRangeToAttack<native><public>()<suspends>:result(void, ai_action_error_type)

    # Change stance to crouch. Will never complete unless interrupted.
    Crouch<native><public>()<suspends>:result(void, ai_action_error_type)

    # Go back to standing.
    StandUp<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a jump.
    Jump<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a slide.
    Slide<native><public>()<suspends>:result(void, ai_action_error_type)

    # Play a random emote from the character emotes bank.
    PlayRandomEmote<native><public>()<suspends>:result(void, ai_action_error_type)

    # Revive the specified target.
    Revive<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Attack the target. The target must have been detected.
    Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Tether the NPC to a position.
    #  'Radius' is in centimeters.
    Tether<native><public>(Location:(/Verse.org/SpatialMath:)vector3, Radius:float):void

    # Tether the NPC to an entity.
    #  'Radius' is in centimeters.
    Tether<native><public>(Target:entity, Radius:float):void

    # Untether the NPC.
    Untether<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `RoamAround` | 今の位置の周りをうろつく。範囲は`Tether`で決める。 |
| `Tether` | 位置かentityの周りに、半径（cm）でつなぐ。 |
| `Untether` | つなぐのをやめる。 |
| `Attack` | 気付いている相手を攻撃する。 |
| `MoveInRangeToAttack` | 今のターゲットを攻撃できる距離まで近づく。 |
| `Revive` | ダウンした相手を起こす。 |
| `Crouch` | しゃがむ。割り込まれるまで終わらない。 |
| `StandUp` | 立ち上がる。 |
| `Jump` | ジャンプする。 |
| `Slide` | スライディングする。 |
| `PlayRandomEmote` | 持っているエモートから、ランダムに1つ踊る。 |

## 関連
- [NPCスポナーとNPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_awareness_component（気付いた相手）](../guard_awareness_component/README.md)
