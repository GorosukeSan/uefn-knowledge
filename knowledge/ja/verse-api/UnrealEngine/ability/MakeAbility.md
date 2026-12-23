# ability.MakeAbility

> 要約: Use のたびに効果の entity（ability_effect）を作る（派生クラスで決める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
MakeAbility<public>()<transacts>:ability_effect_type
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `派生クラスの MakeAbility を直接呼ぶ` → `direct: comps=1 hasEffectComp=yes madeEffects=1`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

NewEffect(Dash:ability(dash_context, dash_effect))<transacts>:dash_effect =
    Dash.MakeAbility()
```
