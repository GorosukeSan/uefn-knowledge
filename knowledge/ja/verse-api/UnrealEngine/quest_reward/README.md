# quest_reward

> 要約: クエストの報酬1つ分です。継承して、渡す処理を`OnGrant`に書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
次の例は、受け取る人のコインを増やす報酬です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# ラウンドの間だけ使うコインの記録
coin_book := class:
    var Coins:[agent]int = map{}

    Add(Agent:agent, Amount:int)<transacts>:void =
        Current := Coins[Agent] or 0
        if (set Coins[Agent] = Current + Amount) {}

coin_reward := class(quest_reward):
    Book:coin_book
    Amount:int

    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        for:
            Membership : Memberships
            Participant := agent_quest_participant[Membership.Participant]
        do:
            Book.Add(Participant.Agent, Amount)
```

`OnGrant`には、受け取る人がまとめて1回で届きます。人数分呼ばれるわけではないので、中で`for`を使って配ります。

作るときは、`Name`、`Description`、`ShortDescription`、`Icon`も渡します。どれか1つでも抜けるとエラー3600です。

## 動きと注意点
### 使えない関数がある
`OnGrant`は`<transacts>`なので、ロールバックできない処理は呼べません。スコアマネージャーの`Activate`などのデバイスの関数を直接呼ぶと、エラーV3512になります。その場合は、報酬の`GrantEvent`をサブスクライブして、そちらで呼びます。

### 渡さない条件を付ける
断り方は2つあり、結果が違います。

| オーバーライドする関数 | 断ったとき |
| --- | --- |
| `CanGrant` | だれにも渡らず、`Grant`はエラーを返す |
| `CanReceive` | その人だけ外れる。`Grant`は成功のまま |

「この報酬は今は配らない」なら`CanGrant`、「もう持っている人には渡さない」なら`CanReceive`です。`CanReceive`で全員が外れても、`OnGrant`は空の配列で1回呼ばれました（v44.00）。

### 自分で渡す
[basic_quest](../basic_quest/README.md)に入れた報酬は自動で渡ります。クエストの外で使うときだけ`Grant`を呼びます。同じ人を2回並べて渡しても、渡るのは1回だけです（v44.00）。

だれが受け取れるかを先に見せたいなら`Preview`を使います。実際には何も渡りません。

## 宣言
```verse
# A unit of payout a quest hands to its memberships. Subclass it to grant anything: an item, currency, experience or an unlock.
# * Grant 100 gold to every participant set to receive when the quest completes.
# * Unlock the next area for the whole server.
# * Grant a bonus reward to participants whose membership `Info` matches a condition.
quest_reward<native><public> := class<abstract><unique><castable>(has_icon, has_description):
    # Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the memberships `CanReceive` accepts, collapses duplicates and hands that set to `OnGrant`.
    # A `CanGrant` refusal is the only error: nothing is delivered and the guard's own errors come back.
    Grant<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([](/Verse.org:)Progression.quest_membership, []quest_reward_error)

    # Returns the memberships `Grant` would pay right now; runs no payout and fires nothing.
    Preview<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[](/Verse.org:)Progression.quest_membership

    # Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return.
    CanGrant<native><native_callable><public>()<reads>:result(void, []quest_reward_error)

    # Succeeds if `Membership` may receive this reward; the default succeeds, and a refusal drops that membership from the grant and is not an error on `Grant`.
    CanReceive<native><native_callable><public>(Membership:(/Verse.org:)Progression.quest_membership)<reads>:result(void, []quest_reward_error)

    # Delivers this reward over `Memberships`, the ones `CanReceive` accepted.
    OnGrant<native_callable><protected>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void

    # Signaled after `Grant` handed its recipients to `OnGrant`.
    GrantEvent<native><final><public>:listenable(quest_reward_grant_event_data) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `GrantEvent` | `listenable(quest_reward_grant_event_data)` | 報酬を渡した |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnGrant` | 渡す処理を書く |
| `CanGrant` | この報酬を配ってよいか |
| `CanReceive` | その人が受け取ってよいか |
| `Grant` | 渡して、受け取った人を返す |
| `Preview` | 今渡したらだれが受け取るかを返す |

## 関連
- [basic_quest](../basic_quest/README.md)
- [entitlement_quest_reward](../entitlement_quest_reward/README.md)
- [quest_reward_grant_event_data](../quest_reward_grant_event_data/README.md)
