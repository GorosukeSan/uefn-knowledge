# equipped_sidekick_component.PlayReaction

> 要約: サイドキックに指定のリアクションを再生するよう要求する。すぐに再生される保証はなく、`StartPlayReactionEvent` で監視する。再生できないリアクションなら失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Request to play a given reaction on the sidekick.
# This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
# This will fail if the Sidekick cannot play the given reaction.
PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 注意点
- すぐ再生される保証はない。`StartPlayReactionEvent` で監視する
