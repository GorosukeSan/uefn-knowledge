# ability_effect_component.OnBeginUse

> 要約: 効果が始まったときに呼ばれる（protected。派生クラスで override）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
OnBeginUse<native_callable><protected>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use の後の、効果 component の呼ばれた順` → `log=`（自作 component が付いていなかったため）
- 片側だけ確認（v44.00 実機）: `(a) ability_effect{} に AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → ` getComp=none abilityComp=builtin comps=1 | use=sameEffect active=1 log= | cancel=fail active=1 log=`
- 片側だけ確認（v44.00 実機）: `(b) ability_effect{AbilityComponent := 自作}: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → ` getComp=none abilityComp=mine comps=1 | use=sameEffect active=1 log= | cancel=fail active=1 log=`
- 確認済み（v44.00 実機、GetComponent と呼ばれた順）: `(c) 既定の AbilityComponent を RemoveFromEntity してから AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginuse_example := class(ability_effect_component):
    OnBeginUse<override>()<transacts>:void =
        Print("effect started")
```
