# quest_reward

> 要約: クエストが参加者へ渡す報酬の単位を表す抽象クラス。サブクラス化してアイテムなどを付与する。付与イベント `GrantEvent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrantEvent` | `GrantEvent<native><final><public>:listenable(quest_reward_grant_event_data) = external {}` | `Grant` が受け取り手を `OnGrant` に渡した後に通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Grant](Grant.md) | この報酬を `Memberships` に付与し、`OnGrant` に渡した所属を返す。`CanGrant` を確認し、`CanReceive` が受け入れる所属を残し、重複を除いて `OnGrant` に渡す。 |
| [Preview](Preview.md) | `Grant` がいま支払うはずの `quest_membership` の配列を返す。支払いやイベント発火は行わない。 |
| [CanGrant](CanGrant.md) | この報酬を付与できるかどうかを返す。既定では成功し、拒否はエラーの戻り値で表す。 |
| [CanReceive](CanReceive.md) | `Membership` がこの報酬を受け取れるなら成功する。既定では成功し、拒否された所属は付与から外れるだけで、`Grant` のエラーにはならない。 |
| [OnGrant](OnGrant.md) | `CanReceive` が受け付けた `Memberships` に対して、この報酬を実際に届ける。 |
