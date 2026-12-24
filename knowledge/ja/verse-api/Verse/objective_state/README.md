# objective_state
> 要約: [objective](../objective/README.md)がいまどの段階にあるかを表す値です。`State`で読めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
成功と失敗の区別は、この値にはありません。どちらも`Complete`です。結果まで知りたいときは、[CompleteEvent](../objective_complete_event_data/README.md)が届いたときに理由を調べて、自分で残しておきます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

PrintState(Goal:objective):void =
    case (Goal.State):
        objective_state.Inactive => Print("Not started")
        objective_state.Active => Print("In progress")
        objective_state.Complete => Print("Done")
        _ => {}
```

`<open>`なenumなので、`case`には`_`の行が要ります。あとから値が増えることがあるためです。

## 動きと注意点
始めていない目標に`Complete`を呼ぶと、`Active`を通らずに`Complete`になります。このときは`OnActivate`が呼ばれないので、終わりの処理では、始まりの処理が済んでいると決めつけないでください。

`progress_objective`は、`SetProgress`で必要な量より下に戻すと、`Complete`から`Active`に戻ります（v44.00）。

## 宣言
```verse
# Lifecycle state of an objective.
objective_state<native><public> := enum<open>:
    # The objective is not running and has not completed.
    Inactive
    # The objective is running and has not completed.
    Active
    # The objective has completed.
    Complete
```

## 値
| 値 | 説明 |
| --- | --- |
| `Inactive` | まだ始まっていないか、止めてある。 |
| `Active` | 進行中。 |
| `Complete` | 終わった。 |

## 関連
- [objective](../objective/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
