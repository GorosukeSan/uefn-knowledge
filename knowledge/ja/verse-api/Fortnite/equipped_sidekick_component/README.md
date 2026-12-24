# equipped_sidekick_component

> 要約: `agent` が装備しているサイドキックの機能を管理するコンポーネント。`sidekick_component` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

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
| `MoodOverride` | `var MoodOverride<override>:?sidekick_mood = external {}` | 通常、Sidekick はゲーム内の行動に応じて気分が変わる。この値を指定すると、Sidekick は渡した気分に固定され、自動の気分システムは上書きされる。 |
| `ChangeMoodEvent` | `ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}` | 内部の気分システムまたは上書きの適用によって、Sidekick の気分が変わるたびに通知する。(前の気分, 新しい気分) を返す。 |
| `StartPlayReactionEvent` | `StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Sidekick がリアクションの再生を始めたときに通知し、再生を始めたリアクションを返す。 |
| `StopPlayReactionEvent` | `StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Sidekick がリアクションの再生を終えたときに通知し、再生したリアクションを返す。 |
| `Show` | `var Show<override>:logic = external {}` | Sidekick が表示されているかどうか。 |
| `AutomaticReactionsEnabled` | `var AutomaticReactionsEnabled<public>:logic = external {}` | Sidekick はプレイヤーの状態に反応するアニメーションを再生する。このシステムが有効かどうか。 |
| `DefaultInteractionEnabled` | `var DefaultInteractionEnabled<public>:logic = external {}` | Sidekick にはプレイヤー向けの操作が組み込まれている。false に設定すると無効にできる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `GetMood` | サイドキックの現在のムードを `sidekick_mood` で返す。 |
| [PlayReaction](PlayReaction.md) | サイドキックに指定のリアクションを再生するよう要求する。すぐに再生される保証はなく、`StartPlayReactionEvent` で監視する。再生できないリアクションなら失敗する（`<decides>`）。 |
| `GetOwningAgent` | このサイドキックを所有する `agent` を返す。取得できなければ失敗する（`<decides>`）。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
