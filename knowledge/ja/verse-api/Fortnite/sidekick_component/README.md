# sidekick_component

> 要約: すべての Sidekick に共通する機能を管理するコンポーネント。ムードの上書き（`MoodOverride`）、ムード変更・リアクション再生のイベント、待機アニメの有効化などを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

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

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MoodOverride` | `var MoodOverride<public>:?sidekick_mood = external {}` | By default, Sidekicks will change their mood depending on actions in the game. This value will lock the Sidekick into the mood passed in, overriding the automat |
| `ChangeMoodEvent` | `ChangeMoodEvent<native><public>:listenable(tuple(sidekick_mood, sidekick_mood))` | Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood. |
| `StartPlayReactionEvent` | `StartPlayReactionEvent<native><public>:listenable(sidekick_reaction)` | Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing. |
| `StopPlayReactionEvent` | `StopPlayReactionEvent<native><public>:listenable(sidekick_reaction)` | Signaled when the Sidekick ends playing a reaction, returns the reaction that played. |
| `IdleAnticsEnabled` | `var IdleAnticsEnabled<public>:logic = external {}` | Enable or disable antics (idle personality animations) on the Sidekick. Enabled by default. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMood](GetMood.md) | Get the Sidekick's current mood. |
| [PlayReaction](PlayReaction.md) | Request to play a given reaction on the Sidekick. This reaction is not guaranteed to play immediately; instead, the Star |

## 注意点
- `<epic_internal>` のためユーザーコードからは使えない。
