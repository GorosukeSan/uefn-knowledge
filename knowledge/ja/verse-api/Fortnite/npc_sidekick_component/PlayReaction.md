# npc_sidekick_component.PlayReaction

> 要約: サイドキックに`Reaction`の再生を要求する。再生できない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Request to play a given reaction on the Sidekick.
# This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
# This will fail if the Sidekick cannot play the given reaction.
PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 注意点
- すぐに再生されるとは限らない。監視には`StartPlayReactionEvent`を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

playreaction_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Sidekick := Entity.GetComponent[npc_sidekick_component]):
            if (Sidekick.PlayReaction[sidekick_reaction.Happy]):
                Print("喜ぶリアクションを要求した")
```
