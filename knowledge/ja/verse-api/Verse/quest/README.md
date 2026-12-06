# quest

> 要約: 動的な参加と最終的な完了状態を持つ達成可能な目標（`objective` を継承する抽象クラス）。`Collection` と参加・離脱のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once.
# * A mission system where every player in the game works toward one shared goal.
# * A tutorial quest line that guides a player through the mechanics of your game, one quest after another.
# * An achievement system where each player owns a quest and progresses toward it alone.
quest<native><public> := class<abstract>(objective):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Collection` | `var<private> Collection<native><public>:quest_collection` | The collection this quest belongs to; an archetype must name one. Write it with `SetCollection`. |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant joins this quest; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant abandons this quest; sends the removed `quest_membership`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Join](Join.md) | Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` |
| [Abandon](Abandon.md) | Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own erro |
| [SetCollection](SetCollection.md) | Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires. |
| [CanJoin](CanJoin.md) | Succeeds if `Participant` may join this quest under `Info`; the default succeeds. Veto by returning errors. |
| [CanAbandon](CanAbandon.md) | Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the defau |
| [OnJoin](OnJoin.md) | Called when a participant joins this quest. |
| [OnAbandon](OnAbandon.md) | Called when a participant abandons this quest. |
| [OnComplete](OnComplete.md) | Called when this quest completes. |
