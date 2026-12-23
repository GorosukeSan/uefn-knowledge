# ability_effect_component.CanCancel

> 要約: Cancel してよいなら成功（protected。派生クラスで override して断れる）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CanCancel が失敗する component で Cancel` → `cancelWhenCanCancelFails=fail active=1 log=`（自作 component が付いていなかったため）
- 片側だけ確認（v44.00 実機）: `(c) のやり方で CanCancel が失敗する component に Cancel` → `cancel=fail active=1 log=BeginUse`
- 確認済み（v44.00 実機、Cancel の成否と呼ばれた順）: `(c) 既定の AbilityComponent を RemoveFromEntity してから AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

cancancel_example := class(ability_effect_component):
    # 取り消しを拒否する（失敗する）
    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        false?
```
