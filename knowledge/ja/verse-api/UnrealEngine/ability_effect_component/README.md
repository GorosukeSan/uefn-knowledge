# ability_effect_component

> 要約: アビリティのプレハブエンティティに必ず付くコンポーネント。アビリティのライフサイクルを扱い、`Context` と `Ability` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Context` | `var<protected> Context<native><public>:?ability_context = external {}` |  |
| `Ability` | `var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginUse](OnBeginUse.md) |  |
| [OnEndUse](OnEndUse.md) |  |
| [EndUse](EndUse.md) |  |
| [Cancel](Cancel.md) |  |
| [CanCancel](CanCancel.md) |  |
