# ability.Use

> 要約: ability を使う。MakeAbility の効果 entity を AbilityEffectParent の子に入れて返す。使えなければ false。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use ×2 して効果 entity の親・ActiveEffects・MakeAbility の回数・component の呼ばれ方` → `first: effect parentIsArg=true ctx=set second=some active=2 madeEffects=2 madeContexts=2 log=`（自作 component が付いていなかったため）
- 確認済み（v44.00 実機、Use の戻り値と OnBeginUse の呼び出し）: `(c) 既定の AbilityComponent を RemoveFromEntity してから AddComponents: 付いたか → Use → 0.1 秒 → 呼ばれ方 → Cancel → 呼ばれ方` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

UseDash(Dash:ability(dash_context, dash_effect), User:entity):void =
    Context := dash_context{Instigator := option{User}}
    # 使えなかったときは false が返る
    Result := Dash.Use(User, Context)
    if (Effect := Result?):
        Print("ability started")
    else:
        Print("ability could not be used")
```
