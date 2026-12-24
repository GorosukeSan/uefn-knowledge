# basic_quest

> 要約: 「目標を達成したら報酬がもらえる」という、よくある形のクエストです。目標が終わると、クエストも終わって報酬が配られます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
派生クラスを1つ作って、目標、報酬、入れておく[quest_collection](../../Verse/quest_collection/README.md)を渡します。次の例は、参加と開始までを行って、進めるための目標を返します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

collect_quest := class(basic_quest){}

StartQuest(Participant:quest_participant, Home:quest_collection, Rewards:[]quest_reward):progress_objective =
    Goal := progress_objective{RequiredProgress := 5.0}
    Quest := collect_quest:
        Objective := Goal
        Collection := Home
    Quest.SetRewards(Rewards)
    Joined := Quest.Join(Participant, quest_participant_info{})
    if (Joined.GetSuccess[]):
        Quest.Activate()
    Goal
```

あとは、返ってきた目標の`SetProgress`を呼ぶだけです。5に届くと自動で終わり、`Rewards`に入れた報酬が渡ります。`Participant`には、1人に1つだけ作った`agent_quest_participant{Agent := Player}`を渡します（[quest_participant](../../Verse/quest_participant/README.md)）。

## 動きと注意点
### 報酬が渡るのは成功したときだけ
目標が終わってクエストが成功すると、報酬が1回だけ渡ります。時間切れのように`fail_objective_reason`で終わらせたときは、何も渡りません。受け取るのは、参加の情報の`Receive`が`true`の人だけです。

### オーバーライドするとき
`OnActivate`や`OnComplete`などをオーバーライドしたら、中で`(super:)OnComplete(Reason)`のように元の処理を必ず呼びます。目標を始める処理や報酬を配る処理は元のほうに入っているので、呼ばないとクエストが進みません。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

announced_quest := class(basic_quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        if (succeed_objective_reason[Reason]):
            Print("クエスト達成")
```

### 途中で目標を替える
`SetObjective`で次の目標に替えられます。クエストが動いていれば、新しい目標もそのまま始まり、貢献している人も引き継がれます。もう終わっている目標を渡すと、クエストもその場で終わります。

### 始めてよいかの確認
`CanActivate`、`CanDeactivate`、`CanComplete`は、自分で付けた条件を調べる関数で、今の状態は見ません。始める前に`CanDeactivate`を呼んでも成功します（v44.00）。今動いているかは`State`で調べます。

### クエスト画面に出す
Fortniteのクエスト画面に出すには、[has_quest_presentation](../has_quest_presentation/README.md)も実装して、`fort_quest_collection`に入れます。

## 宣言
```verse
# A quest that auto-completes when its `Objective` is or becomes `Complete`, and grants its `Rewards` once over the quest's live memberships on a succeeding completion.
# Represents the "Do X, Get Y" paradigm for goal setting: for example, pick up 5 apples, where each apple picked up adds progress, and on completion a reward is distributed to the participants set to receive.
basic_quest<native><public> := class<abstract>((/Verse.org:)Progression.quest, (/Verse.org:)Progression.has_objective, has_quest_rewards):
    # Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` errors.
    CanActivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Succeeds if this quest may be deactivated: this quest's own errors concatenated with the inner `Objective`'s `CanDeactivate` errors.
    CanDeactivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Succeeds if this quest may be completed: this quest's own errors concatenated with the inner `Objective`'s `CanComplete` errors.
    CanComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Called when this quest activates; propagates the activation to the `Objective`.
    OnActivate<override><native><native_callable>()<transacts>:void

    # Called when this quest deactivates; propagates to the `Objective`.
    OnDeactivate<override><native><native_callable>()<transacts>:void

    # Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`.
    OnComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<transacts>:void

    # Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors when `Info` has `Contribute` and that `Objective` tracks them.
    OnJoin<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void

    # Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribution, mirroring `OnJoin`.
    OnAbandon<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void

    # Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this quest if the new objective is already complete.
    SetObjective<override><native><final>(InObjective:(/Verse.org:)Progression.objective)<transacts>:void

    # Writes `Rewards` and refreshes what this quest shows in the quest UI.
    SetRewards<override><native><final>(InRewards:[]quest_reward)<transacts>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetObjective` | 目標を替える |
| `SetRewards` | 報酬の一覧を替える |
| `CanActivate` | 始めてよいか。目標のほうの理由も合わせて返す |
| `CanDeactivate` | 止めてよいか。目標のほうの理由も合わせて返す |
| `CanComplete` | 終えてよいか。目標のほうの理由も合わせて返す |
| `OnActivate` | 始まったときに呼ばれ、目標も始める |
| `OnDeactivate` | 止まったときに呼ばれ、目標も止める |
| `OnComplete` | 終わったときに呼ばれ、成功なら報酬を配る |
| `OnJoin` | だれかが参加したときに呼ばれる。`Contribute`が`true`の人を、貢献者を記録する目標に登録する |
| `OnAbandon` | だれかが抜けたときに呼ばれ、貢献者の登録を外す。目標の側に自分の記録があるなら、[自分でも外す](../../Verse/has_objective_contributors/README.md) |

## 関連
- [progress_objective](../progress_objective/README.md)
- [quest_reward](../quest_reward/README.md)
- [quest](../../Verse/quest/README.md)
- [島内取引](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
