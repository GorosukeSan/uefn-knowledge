# sidekick_component.PlayReaction

> 要約: サイドキックに指定のリアクションを再生するよう要求する。すぐに再生されるとは限らず、監視には `StartPlayReactionEvent` を使う。サイドキックがそのリアクションを再生できない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Request to play a given reaction on the Sidekick.
# This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
# This will fail if the Sidekick cannot play the given reaction.
PlayReaction<public>(Reaction:sidekick_reaction)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

playreaction_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Sidekick := Entity.GetComponent[sidekick_component]):
            if (Sidekick.PlayReaction[sidekick_reaction.Dance]):
                Print("ダンスのリアクションを要求した")
```
