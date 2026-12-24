# quest_participant_info

> 要約: 参加者がクエストとどう関わるかを表すクラス（`member_info_interface` を継承）。`Contribute`・`Observe`・`Receive` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Describes how a participant relates to a quest.
quest_participant_info<native><public> := class<castable>(member_info_interface):
    # Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
    SetContribute<final><native><public>(InContribute:logic)<transacts>:void

    # Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info.
    SetObserve<final><native><public>(InObserve:logic)<transacts>:void

    # Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
    SetReceive<final><public>(InReceive:logic)<transacts>:void = external {}

    # Whether this participant may make progress on the quest; `true` by default.
    # Write it with `SetContribute`.
    var<private> Contribute<native><public>:logic = external {}

    # Whether this participant may observe quest state; `true` by default.
    # Write it with `SetObserve`.
    var<private> Observe<native><public>:logic = external {}

    # Whether this participant may receive rewards; `true` by default.
    # Write it with `SetReceive`.
    var<private> Receive<native><public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Contribute` | `var<private> Contribute<native><public>:logic = external {}` | この participant が quest の進捗を進められるかどうか。デフォルトは `true`。`SetContribute` で書き換える。 |
| `Observe` | `var<private> Observe<native><public>:logic = external {}` | この participant が quest の状態を観察できるかどうか。デフォルトは `true`。`SetObserve` で書き換える。 |
| `Receive` | `var<private> Receive<native><public>:logic = external {}` | この participant が報酬を受け取れるかどうか。デフォルトは `true`。`SetReceive` で書き換える。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetContribute](SetContribute.md) | `Contribute` を設定する。この情報を持つクエストへの貢献者として、この参加者を登録または解除する。 |
| [SetObserve](SetObserve.md) | `Observe` を設定する。この情報を持つクエストの観察者として、この参加者を登録または解除する。 |
| [SetReceive](SetReceive.md) | `Receive` を設定する。この情報を持つクエストの報酬受取人として、この参加者を登録または解除する。 |

## 仕様（宣言）
- 実機の記録: `quest_participant_info{}` の既定は `c=1o=1r=1`（Contribute・Observe・Receive が全部 true）。
- 実機の記録: Join 済みの membership の `Info` に `SetContribute(false)` すると、membership の `Info` も、collection から引いた membership の `Info` も `c=0` になる（`member`・`inColl`）。
