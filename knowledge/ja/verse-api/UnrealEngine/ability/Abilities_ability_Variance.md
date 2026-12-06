# ability.Abilities_ability_Variance

> 要約: `ability` の型の分散を表す内部用の関数。4 つの引数を取り、`tuple(ability_effect_type, context_type, ability_effect_type)` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
(/UnrealEngine.com/Abilities/ability:)Abilities_ability_Variance<private>(:context_type, :ability_effect_type, :context_type, :context_type):tuple(ability_effect_type, context_type, ability_effect_type) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `<private>` のため、ユーザーコードからは呼べない。
