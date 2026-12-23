# ability_effect_component.OnEndUse

> 要約: 効果が終わったときに呼ばれる（理由付き）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use → 効果 entity を RemoveFromParent したときの OnEndUse の理由` → `afterEffectEntityRemoved: active=0 log=`（自作 component が付いていなかったため）
- 片側だけ確認（v44.00 実機）: `(c) のやり方で Use → 効果 entity を RemoveFromParent → OnEndUse の理由` → `active=0 log=BeginUse,EndUse(other)`
- 確認済み（v44.00 実機、Cancel の成否と呼ばれた順）: `(c) 既定の AbilityComponent を RemoveFromEntity してから AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onenduse_example := class(ability_effect_component):
    OnEndUse<override>(Reason:?cancel_reason)<transacts>:void =
        if (R := Reason?, ability_ended[R]):
            Print("ended normally")
        else:
            Print("cancelled")
```
