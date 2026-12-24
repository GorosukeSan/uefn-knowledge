# sidekick_component

> 要約: サイドキックの気分を決めたり、喜ぶ・踊るなどのリアクションをさせたりするcomponentです。NPCのサイドキックと、プレイヤーが連れているサイドキックに共通です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
実際に付いているのは、これを継承した次の2つです。どちらにも使う処理なら、引数の型を`sidekick_component`にしておけば1つで済みます。

- NPCのサイドキック: [npc_sidekick_component](../npc_sidekick_component/README.md)
- プレイヤーが装備しているサイドキック: [equipped_sidekick_component](../equipped_sidekick_component/README.md)

## 使い方
次の例は、ゴールしたときにサイドキックを踊らせて、踊り終わるまで待ちます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

DanceAtGoal(Sidekick:sidekick_component)<suspends>:void =
    if (Sidekick.PlayReaction[sidekick_reaction.Dance]):
        race:
            Sleep(10.0)
            loop:
                Finished := Sidekick.StopPlayReactionEvent.Await()
                if (Finished = sidekick_reaction.Dance):
                    break
```

`PlayReaction[]`は「やってほしい」と頼む関数で、すぐに始まるとは限りません。終わりを待つときは、`StopPlayReactionEvent`で、頼んだリアクションが終わったことを確かめます。始まらないまま待ち続けないように、時間の上限も付けています。

## 動きと注意点
### 気分
サイドキックの気分は、ふだんはゲームの状況に合わせて変わります。`MoodOverride`に値を入れると、その気分のまま変わらなくなります。自動に戻すときは`false`を入れます。

```verse
set Sidekick.MoodOverride = option{sidekick_mood.Worried}
```

`ChangeMoodEvent`は、変わる前の気分と変わった後の気分を渡してきます。

### 何もしていないときのしぐさ
待っている間のしぐさは、最初から有効です。会話のシーンで動いてほしくないときは、`IdleAnticsEnabled`を`false`にします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality shared by all Sidekick types.
sidekick_component<native><public> := class<abstract><final_super><epic_internal>(component):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<public>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<public>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood.
    ChangeMoodEvent<native><public>:listenable(tuple(sidekick_mood, sidekick_mood))

    # Request to play a given reaction on the Sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<public>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<native><public>:listenable(sidekick_reaction)

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<native><public>:listenable(sidekick_reaction)

    # Enable or disable antics (idle personality animations) on the Sidekick. Enabled by default.
    var IdleAnticsEnabled<public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MoodOverride` | `?sidekick_mood` | 気分を固定する。`false`なら自動 |
| `IdleAnticsEnabled` | `logic` | 待っている間のしぐさをするか |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | 気分が変わった（前、後） |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが始まった |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが終わった |

## 関数
| 関数 | 説明 |
| --- | --- |
| `PlayReaction` | リアクションを頼む。そのサイドキックができないものなら失敗する |
| `GetMood` | 今の気分を返す |

## 関連
- [sidekick_reaction](../sidekick_reaction/README.md)
- [sidekick_mood](../sidekick_mood/README.md)
