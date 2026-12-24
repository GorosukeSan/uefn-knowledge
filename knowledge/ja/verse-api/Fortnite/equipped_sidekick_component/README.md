# equipped_sidekick_component

> 要約: プレイヤーが連れているサイドキックを操作するcomponentです。隠す、自動の反応を止める、話しかけられないようにする、といったことができます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
次の例は、かくれんぼやムービーの間だけサイドキックを隠して、終わったら元に戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

HideFor(Sidekick:equipped_sidekick_component, Seconds:float)<suspends>:void =
    # もう隠れているなら、戻すのは先に隠した側に任せる
    if (Sidekick.Show?):
        set Sidekick.Show = false
        defer:
            set Sidekick.Show = true
        Sleep(Seconds)
```

`defer`に戻す処理を書いておくと、途中で打ち切られたときも消えたままになりません。

## 動きと注意点
- `AutomaticReactionsEnabled`は、プレイヤーの様子に合わせて勝手に反応する機能です。自分で`PlayReaction[]`を使う場面では、`false`にしておくと、勝手な反応が混ざりません。
- `DefaultInteractionEnabled`は、サイドキックに話しかけたときの、もともとの反応です。すぐ近くにボタンや宝箱がある島では、`false`にするとインタラクトの取り違えを防げます。
- 気分の固定は[sidekick_component](../sidekick_component/README.md)と同じです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality specifically for an agent's equipped Sidekick.
equipped_sidekick_component<native><public> := class<final_super><epic_internal>(sidekick_component, showable):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<override>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<override><native>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns (Previous Mood, New Mood).
    ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}

    # Request to play a given reaction on the sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Get the agent that owns this Sidekick.
    GetOwningAgent<native><public>()<transacts><decides>:agent

    # Is the Sidekick visible?
    var Show<override>:logic = external {}

    # The Sidekick will run animations to react to the state of the player. Is this system enabled?
    var AutomaticReactionsEnabled<public>:logic = external {}

    # Sidekicks have a built-in player interaction; this can be disabled by setting this to false.
    var DefaultInteractionEnabled<public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Show` | `logic` | 見えているか |
| `AutomaticReactionsEnabled` | `logic` | プレイヤーの様子に自動で反応するか |
| `DefaultInteractionEnabled` | `logic` | もともとのインタラクトを受け付けるか |
| `MoodOverride` | `?sidekick_mood` | 気分を固定する。`false`なら自動 |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | 気分が変わった（前、後） |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが始まった |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | リアクションが終わった |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetOwningAgent` | 連れている人を返す。分からなければ失敗する |
| `PlayReaction` | リアクションを頼む。できないものなら失敗する |
| `GetMood` | 今の気分を返す |

## 関連
- [sidekick_component](../sidekick_component/README.md)
- [sidekick_reaction](../sidekick_reaction/README.md)
