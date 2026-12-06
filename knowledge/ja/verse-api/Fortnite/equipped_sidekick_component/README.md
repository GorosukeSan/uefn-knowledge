# equipped_sidekick_component

> 要約: `agent` が装備しているサイドキックの機能を管理するコンポーネント。`sidekick_component` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality specifically for an agent's equipped Sidekick.
equipped_sidekick_component<native><public> := class<final_super><epic_internal>(sidekick_component, showable):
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
