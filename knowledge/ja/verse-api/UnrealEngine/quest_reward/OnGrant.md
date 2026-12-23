# quest_reward.OnGrant

> 要約: `CanReceive` が受け付けた `Memberships` に対して、この報酬を実際に届ける。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Delivers this reward over `Memberships`, the ones `CanReceive` accepted.
OnGrant<native_callable><protected>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人に Grant → OnGrant の回数と GrantEvent` → `calls=1 granted=1 event=1`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ongrant_example := class(quest_reward):
    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        Print("granting to {Memberships.Length}")
```
