# equipped_sidekick_component

> 要約: `agent` が装備しているサイドキックの機能を管理するコンポーネント。`sidekick_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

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

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MoodOverride` | `var MoodOverride<override>:?sidekick_mood = external {}` | By default, Sidekicks will change their mood depending on actions in the game. This value will lock the Sidekick into the mood passed in, overriding the automat |
| `ChangeMoodEvent` | `ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}` | Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns (Previous Mood, New Mood). |
| `StartPlayReactionEvent` | `StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing. |
| `StopPlayReactionEvent` | `StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Signaled when the Sidekick ends playing a reaction, returns the reaction that played. |
| `Show` | `var Show<override>:logic = external {}` | Is the Sidekick visible? |
| `AutomaticReactionsEnabled` | `var AutomaticReactionsEnabled<public>:logic = external {}` | The Sidekick will run animations to react to the state of the player. Is this system enabled? |
| `DefaultInteractionEnabled` | `var DefaultInteractionEnabled<public>:logic = external {}` | Sidekicks have a built-in player interaction; this can be disabled by setting this to false. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMood](GetMood.md) | Get the Sidekick's current mood. |
| [PlayReaction](PlayReaction.md) | Request to play a given reaction on the sidekick. This reaction is not guaranteed to play immediately; instead, the Star |
| [GetOwningAgent](GetOwningAgent.md) | Get the agent that owns this Sidekick. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
