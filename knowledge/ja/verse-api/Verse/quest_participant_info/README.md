# quest_participant_info

> 要約: 参加者がクエストとどう関わるかを表すクラス（`member_info_interface` を継承）。`Contribute`・`Observe`・`Receive` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Describes how a participant relates to a quest.
quest_participant_info<native><public> := class<castable>(member_info_interface):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Contribute` | `var<private> Contribute<native><public>:logic = external {}` | Whether this participant may make progress on the quest; `true` by default. Write it with `SetContribute`. |
| `Observe` | `var<private> Observe<native><public>:logic = external {}` | Whether this participant may observe quest state; `true` by default. Write it with `SetObserve`. |
| `Receive` | `var<private> Receive<native><public>:logic = external {}` | Whether this participant may receive rewards; `true` by default. Write it with `SetReceive`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetContribute](SetContribute.md) | Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info. |
| [SetObserve](SetObserve.md) | Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info. |
| [SetReceive](SetReceive.md) | Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info. |
