# objective_complete_event_data
> 要約: [objective](../objective/README.md)の`CompleteEvent`で届く、終わった目標とその理由の組です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# 目標が終わる前に呼ぶ。終わった後に呼ぶと、次に終わるまで返らない
WaitForResult(Goal:objective)<suspends>:logic =
    Data := Goal.CompleteEvent.Await()
    if (succeed_objective_reason[Data.Reason]):
        true
    else:
        false
```

成功か失敗かは`Reason`のキャストで見分けます。イベントは終わったことしか伝えないので、必ず両方の場合を考えておきます。同じ関数で複数の目標をサブスクライブしているときは、`Objective`でどれが終わったかわかります。

## 宣言
```verse
# Delivered by `objective.CompleteEvent`.
objective_complete_event_data<native><public> := struct<epic_internal>:
    # The objective that completed.
    Objective<native><public>:objective

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Objective` | `objective` | 終わった目標。 |
| `Reason` | `complete_objective_reason` | 終わった理由。 |

## 関連
- [objective](../objective/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
