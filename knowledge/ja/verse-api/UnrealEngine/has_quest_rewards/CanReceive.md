# has_quest_rewards.CanReceive

> 要約: `Membership` がこのクエストから `Reward` を受け取れるなら成功する。既定では全員を受け入れる。拒否された所属は、その報酬のリストから外れるだけでエラーにはならない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone.
# A refusal drops that membership from that reward's list and is not an error.
CanReceive<public>(Membership:(/Verse.org:)Progression.quest_membership, Reward:quest_reward)<reads>:result(void, []quest_reward_error) = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人の membership と Rw で CanReceive` → `default=ok`
