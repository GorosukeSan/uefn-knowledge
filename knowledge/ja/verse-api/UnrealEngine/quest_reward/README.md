# quest_reward

> 要約: クエストが参加者へ渡す報酬の単位を表す抽象クラス。サブクラス化してアイテムなどを付与する。付与イベント `GrantEvent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A unit of payout a quest hands to its memberships. Subclass it to grant anything: an item, currency, experience or an unlock.
# * Grant 100 gold to every participant set to receive when the quest completes.
# * Unlock the next area for the whole server.
# * Grant a bonus reward to participants whose membership `Info` matches a condition.
quest_reward<native><public> := class<abstract><unique><castable>(has_icon, has_description):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrantEvent` | `GrantEvent<native><final><public>:listenable(quest_reward_grant_event_data) = external {}` | Signaled after `Grant` handed its recipients to `OnGrant`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Grant](Grant.md) | Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the membership |
| [Preview](Preview.md) | Returns the memberships `Grant` would pay right now; runs no payout and fires nothing. |
| [CanGrant](CanGrant.md) | Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return. |
| [CanReceive](CanReceive.md) | Succeeds if `Membership` may receive this reward; the default succeeds, and a refusal drops that membership from the gra |
| [OnGrant](OnGrant.md) | Delivers this reward over `Memberships`, the ones `CanReceive` accepted. |
