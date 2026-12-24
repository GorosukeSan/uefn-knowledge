# npc_sidekick_component

> 要約: NPCとして出したサイドキックを操作するcomponentです。プレイヤーが装備しているサイドキックと同じ見た目に変えることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
気分やリアクションの使い方は[sidekick_component](../sidekick_component/README.md)と同じです。ここだけにあるのは、見た目を写す`ApplyEquippedSidekickCosmetic[]`です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# NPC の見た目を、その人が装備しているサイドキックに合わせる
DressLikeSidekickOf(Npc:entity, Owner:agent):void =
    if:
        Sidekick := Npc.GetComponent[npc_sidekick_component]
        Sidekick.ApplyEquippedSidekickCosmetic[Owner]
    then:
        Print("見た目を合わせた")
        if (Sidekick.PlayReaction[sidekick_reaction.Happy]) {}
```

リアクションを同じ`if`の条件に並べないのは、リアクションが失敗したときに、写した見た目までロールバックされるためです。

`ApplyEquippedSidekickCosmetic[]`が失敗するのは、次のどちらかのときです。

- NPCの定義で、見た目をFortniteのサイドキックにしていない
- 渡した人が、ロッカーでサイドキックを装備していない

サイドキックを持っていないプレイヤーもいるので、失敗したら元の見た目のまま進むように作ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality specifically for an NPC Sidekick.
npc_sidekick_component<native><public> := class<final_super><epic_internal>(sidekick_component):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<override>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<override><native>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood.
    ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}

    # Request to play a given reaction on the Sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC.
    # This will fail if the NPC does not use the FortniteSidekick cosmetic look or if the given agent does not have a Sidekick equipped in their locker.
    ApplyEquippedSidekickCosmetic<native><public>(Agent:agent)<transacts><decides>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MoodOverride` | `?sidekick_mood` | 気分を固定する。`false`なら自動 |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | 気分が変わった（前、後） |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが始まった |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが終わった |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ApplyEquippedSidekickCosmetic` | 渡した人が装備しているサイドキックの見た目と設定を、このNPCに写す |
| `PlayReaction` | リアクションを頼む。できないものなら失敗する |
| `GetMood` | 今の気分を返す |

## 関連
- [sidekick_component](../sidekick_component/README.md)
- [npc_spawner_device](../npc_spawner_device/README.md)
- [NPC スポナーと NPC の制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
