# ability_effect_component.Cancel

> 要約: 効果を理由付きで止める。CanCancel が失敗したら止めずに失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use → Cancel[ability_ended{}]` → `cancel=fail active=1 log=`（自作 component が付いていなかったため）
- 確認済み（v44.00 実機、Cancel の成否と呼ばれた順）: `(c) 既定の AbilityComponent を RemoveFromEntity してから AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Stop(Effect:ability_effect_component)<transacts>:void =
    # CanCancel が許可しなければ失敗する
    if (Effect.Cancel[ability_ended{}]):
        Print("cancelled")
    else:
        Print("cancel refused")
```
