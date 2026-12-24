# quest_reward_grant_event_data

> 要約: 報酬を渡したときに届く情報です。どの報酬を、だれが受け取ったかが入っています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
[quest_reward](../quest_reward/README.md)の`GrantEvent`で受け取ります。次の例は、受け取った人数を記録します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Simulation }

WatchReward(Reward:quest_reward):cancelable =
    Reward.GrantEvent.Subscribe(OnGranted)

OnGranted(Data:quest_reward_grant_event_data):void =
    if (Data.Recipients.Length > 0):
        Print("受け取った人数: {Data.Recipients.Length}")
```

受け取れる人がいないと、`Recipients`が空のまま届くことがあります。「獲得」と表示するなら、先に中身があるかを見ます。

## 宣言
```verse
# Delivered by `quest_reward.GrantEvent`.
quest_reward_grant_event_data<native><public> := struct<epic_internal>:
    # The reward that was granted.
    Reward<native><public>:quest_reward

    # The memberships the reward was issued to, which may be empty.
    Recipients<native><public>:[](/Verse.org:)Progression.quest_membership
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Reward` | `quest_reward` | 渡した報酬 |
| `Recipients` | `[]quest_membership` | 受け取った人 |

## 関連
- [quest_reward](../quest_reward/README.md)
