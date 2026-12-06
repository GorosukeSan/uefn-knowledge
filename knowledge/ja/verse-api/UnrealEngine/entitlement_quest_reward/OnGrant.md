# entitlement_quest_reward.OnGrant

> 要約: 所有者がプレイヤーエージェントでないメンバーシップをスキップして、報酬を付与する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Skips memberships whose participant is not a player agent.
OnGrant<override><native><final>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
