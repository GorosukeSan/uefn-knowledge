# ability

> 要約: シーングラフ上にあり、アビリティの高レベルな記述を表す抽象クラス（`has_icon` を継承）。使用開始・終了のイベント、有効なエフェクト、アイコンなどを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Lives in the scene graph and is the high level description of an ability.
# Knows if an ability can run, cooldowns, distance and targeting requirements etc...
ability<native><public>(context_type:subtype(ability_context), ability_effect_type:subtype(ability_effect)) := class<abstract>(has_icon):
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Abilities_ability_VarVariance` | `var (/UnrealEngine.com/Abilities/ability:)Abilities_ability_VarVariance<private>:?tuple(ability_effect_type) = external {}` |  |
| `BeginUseEvent` | `BeginUseEvent<native><public>:listenable(entity) = external {}` |  |
| `EndUseEvent` | `EndUseEvent<native><public>:listenable(entity) = external {}` |  |
| `ActiveEffects` | `var<private> ActiveEffects<native><public>:[]ability_effect_type = external {}` |  |
| `Icon` | `var Icon<override>:texture = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Abilities_ability_Variance](Abilities_ability_Variance.md) |  |
| [Use](Use.md) |  |
| [CanUse](CanUse.md) |  |
| [MakeContext](MakeContext.md) |  |
| [MakeAbility](MakeAbility.md) |  |
