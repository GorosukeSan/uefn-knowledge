# npc_sidekick_component.ApplyEquippedSidekickCosmetic

> 要約: `Agent`が現在装備しているサイドキックの見た目とカスタマイズを、このサイドキックNPCに適用する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC.
# This will fail if the NPC does not use the FortniteSidekick cosmetic look or if the given agent does not have a Sidekick equipped in their locker.
ApplyEquippedSidekickCosmetic<native><public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- NPCがFortniteSidekickのコスメティックを使っていない場合、または`Agent`がロッカーにサイドキックを装備していない場合は失敗する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

applyequippedsidekickcosmetic_example := class<final_super>(component):
    ApplyTo(Agent:agent):void =
        if (Sidekick := Entity.GetComponent[npc_sidekick_component]):
            if (Sidekick.ApplyEquippedSidekickCosmetic[Agent]):
                Print("装備中のサイドキックの見た目を適用した")
```
