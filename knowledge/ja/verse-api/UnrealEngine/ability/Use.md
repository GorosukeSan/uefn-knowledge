# ability.Use

> 要約: ability を使う。MakeAbility の効果 entity を AbilityEffectParent の子に入れて返す。使えなければ false。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use ×2 して効果 entity の親・ActiveEffects・MakeAbility の回数・component の呼ばれ方` → `first: effect parentIsArg=true ctx=set second=some active=2 madeEffects=2 madeContexts=2 log=`
