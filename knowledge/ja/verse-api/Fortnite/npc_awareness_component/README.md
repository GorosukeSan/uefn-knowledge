# npc_awareness_component

> 要約: NPCが今だれに気付いているかを教えてくれるcomponentです。見つけた、見失った、音を聞いた、触れられた、のイベントもここで受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
近づくと振り向く店員、見つかると警報が鳴る監視役など、NPCに気付かれたことをきっかけに何かを始めるときに使います。ガードの警戒の段階まで見たいなら、これを継承した[guard_awareness_component](../guard_awareness_component/README.md)を使います。

## 使い方
次の例は、敵を見つけたNPCが、見失うまで相手のほうを向き続けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Teams }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

lookout_behavior := class(npc_behavior):

    OnBegin<override>()<suspends>:void =
        if:
            Npc := GetEntity[]
            Actions := Npc.GetComponent[npc_actions_component]
            Awareness := Npc.GetComponent[npc_awareness_component]
        then:
            loop:
                # ほかの敵を見ている間に気付いた敵もいるので、一覧から選ぶ
                if (Enemy := FindEnemy[Awareness]):
                    race:
                        Actions.Focus(Enemy)
                        WaitUntilLost(Awareness, Enemy)
                else:
                    Awareness.DetectTargetEvent.Await()
                # 一覧が変わるのを少し待つ
                Sleep(0.1)

    # 気付いている敵がいなければ失敗する
    FindEnemy(Awareness:npc_awareness_component)<transacts><decides>:entity =
        Enemies := for (Info : Awareness.DetectedTargets, Info.Attitude = team_attitude.Hostile):
            Info.Target
        Enemies[0]

    WaitUntilLost(Awareness:npc_awareness_component, Target:entity)<suspends>:void =
        loop:
            Lost := Awareness.ForgetTargetEvent.Await()
            if (Lost = Target):
                break
```

`ForgetTargetEvent`は見失った相手の`entity`を渡してくるので、今見ている相手と同じになるまで待っています。このクラスは、NPCのキャラクター定義に指定して使います。

## 動きと注意点
- 味方に気付いたときも届きます。敵だけを扱うなら、[npc_target_info](../npc_target_info/README.md)の`Attitude`で絞ります。
- 見る・聞く・触れるの各イベントは、NPCの定義でその感覚を有効にしていないと届きません。
- NPCの定義に`npc_behavior`を指定していないと、`GetComponent`で取り出せません。上の例のように、行動のクラスの中で取り出すのが確実です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC perception management
npc_awareness_component<native><public> := class<final_super><epic_internal>(component):
    # Information about all detected targets.
    var<private> DetectedTargets<native><public>:[]npc_target_info = external {}

    # Event when a target was detected.
    DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target was forgotten.
    ForgetTargetEvent<native><public>:listenable(entity) = external {}

    # Event when a target is seen. Sight sense must be active.
    SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is heard. Hearing sense must be active.
    HearTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is touched. Touch sense must be active.
    TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DetectedTargets` | `[]npc_target_info` | 今気付いている相手の一覧 |
| `DetectTargetEvent` | `listenable(npc_target_info)` | 相手に気付いた |
| `ForgetTargetEvent` | `listenable(entity)` | 相手を忘れた |
| `SeeTargetEvent` | `listenable(npc_target_info)` | 相手が見えた |
| `HearTargetEvent` | `listenable(npc_target_info)` | 相手の音が聞こえた |
| `TouchTargetEvent` | `listenable(npc_target_info)` | 相手に触れられた |

## 関連
- [npc_target_info](../npc_target_info/README.md)
- [guard_awareness_component](../guard_awareness_component/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
