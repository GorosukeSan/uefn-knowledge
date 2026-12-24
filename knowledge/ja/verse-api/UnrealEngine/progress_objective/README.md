# progress_objective

> 要約: 「10個集める」のように、数で進む目標です。必要な数に届くと、自動で終わります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使いどころ
数えるだけの目標なら、[objective](../../Verse/objective/README.md)を継承しなくても、これで足ります。参加する人や報酬も扱うなら、[basic_quest](../basic_quest/README.md)の`Objective`に入れます。

## 使い方
次の例は、コインを拾うたびに1つ進め、10枚で終わったら知らせます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

coin_goal := class:
    Goal:progress_objective = progress_objective{RequiredProgress := 10.0}

    Start():void =
        Goal.Activate()

    AddCoin():void =
        Goal.SetProgress(Goal.Progress + 1.0)

    WaitUntilDone()<suspends>:void =
        Goal.CompleteEvent.Await()
        Print("全部集めた")
```

`SetProgress`に渡すのは、増やす量ではなく、進めたあとの値です。1つ進めるなら、今の`Progress`に1を足して渡します。

## 動きと注意点
### 範囲は自動で収まる
`SetProgress`に大きすぎる値を渡しても`RequiredProgress`まで、負の値を渡しても0までです。数えすぎを自分で防ぐ必要はありません。

ただし`NaN`を渡すと、必要な数まで進んで終わってしまいました（v44.00）。割り算の結果を渡すときは、0で割っていないかを先に確かめます。

### 始める前でも進む
`Activate`する前に`SetProgress`を呼んでも値は入り、必要な数に届けば終わります。先に終わっていた場合、そのあとの`Activate`は成功しますが、状態は`Complete`のままです（v44.00）。開始前に拾った分を数えたくないなら、`State`が`Active`かどうかを見てから呼びます。

### 終わったあとに戻る
終わった目標の値を下げると、`Active`に戻ります（v44.00）。この目標の`CompleteEvent`で報酬を渡していると、もう一度終わって二重に渡ることがあります。`basic_quest`に入れた場合は、クエストが終わるのは1回だけなので、報酬も1回です。

### 必要な数を変える
`SetRequiredProgress`で今の進み具合以下まで下げると、`Progress`も新しい値まで下がり、その場で終わります。digestによると、下げたときに`ProgressEvent`も届きます。負の値や`NaN`は0として扱われます。参加人数に合わせて減らすときは、終わってもよいタイミングかを確かめます。最初から0にした目標は、始めた時点で終わっています。

## 宣言
```verse
# Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`.
# A commanded `Complete()` succeeds at any progress and does not advance it.
progress_objective<native><public> := class((/Verse.org:)Progression.objective):
    # Returns progress in `"X / Y"` format.
    GetProgress<override><native><final>()<reads>:message

    # Sets current progress, clamped to `[0, RequiredProgress]`.
    SetProgress<native><final><public>(InProgress:float)<transacts>:void

    # Sets the target progress; a negative or NaN value becomes `0`.
    # Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
    SetRequiredProgress<native><final><public>(InRequiredProgress:float)<transacts>:void

    # Current progress toward `RequiredProgress`; an authored value is clamped to `[0, RequiredProgress]` at activation.
    # Write it with `SetProgress`.
    var<private> Progress<native><public>:float = external {}

    # Target progress for completion; an authored value is not clamped, and `0` reads complete from activation.
    # Write it with `SetRequiredProgress`.
    var<private> RequiredProgress<native><public>:float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Progress` | `float` | 今の進み具合。変えるのは`SetProgress` |
| `RequiredProgress` | `float` | 終わるのに必要な値。変えるのは`SetRequiredProgress` |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetProgress` | 進み具合を、渡した値にする |
| `SetRequiredProgress` | 必要な値を変える |
| `GetProgress` | 「3 / 10」の形の`message`を返す |

## 関連
- [basic_quest](../basic_quest/README.md)
- [objective](../../Verse/objective/README.md)
- [objective_state](../../Verse/objective_state/README.md)
