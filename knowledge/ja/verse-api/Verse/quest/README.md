# quest
> 要約: 人が参加したり抜けたりできる目標です。[objective](../objective/README.md)を継承していて、「だれが参加しているか」と「どの集まりに属するか」が加わります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
「目標を達成したら報酬」という普通のクエストは、このクラスではなく`basic_quest`で作ります。中の目標が終わるとクエストも終わり、報酬も配られます。

`quest`を直接継承するのは、報酬が要らないときや、終わり方をすべて自分で決めたいときです。どちらも参加と放棄の扱いはこのページのとおりです。

## 使い方
定員のあるクエストです。いまの参加人数は、属している[quest_collection](../quest_collection/README.md)に聞きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

quest_full_error := class(quest_error){}

party_quest := class(quest):
    MaxMembers:int = 4
    FullError:quest_full_error = quest_full_error{}

    CanJoin<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if:
            Members := Collection.Quests[Self]
            Members.Length >= MaxMembers
        then:
            MakeError(array{FullError})
        else:
            MakeSuccess()

# 参加できたら true を返す
JoinParty(Quest:party_quest, Participant:quest_participant)<transacts>:logic =
    Joined := Quest.Join(Participant, quest_participant_info{})
    if (Joined.GetSuccess[]):
        true
    else:
        # 満員のほか、参加中の人やクエストが終わった後でもここに来る
        Print("Could not join")
        false
```

`Collection`にはデフォルト値が無いので、作るときに必ず渡します。省くとエラー3600になります。参加するのは`agent`そのものではなく、[quest_participant](../quest_participant/README.md)です。`agent_quest_participant{Agent := Player}`を1人に1つだけ作り、参加にも放棄にも同じ物を渡します。

## 参加と放棄
`Join`と`Abandon`は`result`を返します。v44.00では次の結果でした。

| 呼び方 | 結果 |
| --- | --- |
| `Activate`する前に`Join` | 成功する |
| 参加中の人がもう一度`Join` | エラー |
| 終わったクエストに`Join` | エラー |
| 参加していない人が`Abandon` | エラー |

参加すると、クエスト、参加者、コレクションの順に`OnJoin`が呼ばれます。放棄ではこの逆順で`OnAbandon`が呼ばれます。だれかが抜けても、クエストは残りの人のために続きます。

## 動きと注意点
終わるのは1回だけです。普通の`objective`と違い、2回目の`Complete`はエラーになります。もう一度遊ばせるときは、新しいクエストを作ります。

クエストには「失敗」という状態がありません。勝ち負けは[complete_objective_reason](../complete_objective_reason/README.md)で伝わり、参加者全員に同じ理由が届きます。人ごとに成否を分けたいなら、クエストも人ごとに作ります。

`OnComplete`は、クエスト、参加者（人数分）、コレクションの順に呼ばれます（v44.00）。クエストの`OnComplete`をオーバーライドするときは、中で`(super:)OnComplete(Reason)`を呼んでください。呼ばないと、クエストは完了しません。

`SetCollection`でほかのコレクションに移すと、参加者もそのまま移ります。このとき参加と放棄のイベントは出ません。

## 宣言
```verse
# A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once.
# * A mission system where every player in the game works toward one shared goal.
# * A tutorial quest line that guides a player through the mechanics of your game, one quest after another.
# * An achievement system where each player owns a quest and progresses toward it alone.
quest<native><public> := class<abstract>(objective):
    # Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` veto returns that guard's own errors.
    (/Verse.org/Progression/quest:)Join<native><final><public>(Participant:quest_participant, Info:quest_participant_info)<transacts>:result(quest_membership, []quest_error)

    # Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own errors.
    Abandon<native><final><public>(Participant:quest_participant)<transacts>:result(void, []quest_error)

    # Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires.
    SetCollection<native><final><public>(InCollection:quest_collection)<transacts>:void

    # Succeeds if `Participant` may join this quest under `Info`; the default succeeds.
    # Veto by returning errors.
    CanJoin<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)

    # Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds.
    # Veto by returning errors.
    CanAbandon<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)

    # Called when a participant joins this quest.
    OnJoin<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void

    # Called when a participant abandons this quest.
    OnAbandon<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void

    # Called when this quest completes.
    OnComplete<override><native><native_callable>(Reason:complete_objective_reason)<transacts>:void

    # The collection this quest belongs to; an archetype must name one.
    # Write it with `SetCollection`.
    var<private> Collection<native><public>:quest_collection

    # Signaled when a participant joins this quest; sends the new `quest_membership`.
    JoinEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when a participant abandons this quest; sends the removed `quest_membership`.
    AbandonEvent<native><final><public>:listenable(quest_membership) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Collection` | `quest_collection` | 属しているコレクション。作るときに必ず渡し、あとからは`SetCollection`で変える。 |
| `JoinEvent` | `listenable(quest_membership)` | 参加したときに、新しい[quest_membership](../quest_membership/README.md)を届ける。 |
| `AbandonEvent` | `listenable(quest_membership)` | 抜けたときに、外れた`quest_membership`を届ける。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Join` | 参加させて、`quest_membership`を返す。 |
| `Abandon` | 参加をやめさせる。 |
| `SetCollection` | ほかのコレクションへ、参加者ごと移す。 |
| `CanJoin`、`CanAbandon` | してよいかを答える。[quest_error](../quest_error/README.md)を返すと断れる。 |
| `OnJoin`、`OnAbandon`、`OnComplete` | そうなったときに呼ばれる。オーバーライドして使う。 |

## 関連
- [quest_collection](../quest_collection/README.md)
- [quest_participant](../quest_participant/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
- [有料アイテムとクエスト](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
