# quest_reward

> Summary: A unit of payout a quest hands to its memberships. Subclass it to grant anything: an item, currency, experience or an unlock. * Grant 100 gold to every participant set to receive when the quest completes. * Unlock the next area for the whole server. * Grant a bonus reward to participants whose membership `Info` matches a condition.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A unit of payout a quest hands to its memberships. Subclass it to grant anything: an item, currency, experience or an unlock.
# * Grant 100 gold to every participant set to receive when the quest completes.
# * Unlock the next area for the whole server.
# * Grant a bonus reward to participants whose membership `Info` matches a condition.
quest_reward<native><public> := class<abstract><unique><castable>(has_icon, has_description):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `GrantEvent` | `GrantEvent<native><final><public>:listenable(quest_reward_grant_event_data) = external {}` | Signaled after `Grant` handed its recipients to `OnGrant`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Grant](Grant.md) | Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the membership |
| [Preview](Preview.md) | Returns the memberships `Grant` would pay right now; runs no payout and fires nothing. |
| [CanGrant](CanGrant.md) | Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return. |
| [CanReceive](CanReceive.md) | Succeeds if `Membership` may receive this reward; the default succeeds, and a refusal drops that membership from the gra |
| [OnGrant](OnGrant.md) | Delivers this reward over `Memberships`, the ones `CanReceive` accepted. |
