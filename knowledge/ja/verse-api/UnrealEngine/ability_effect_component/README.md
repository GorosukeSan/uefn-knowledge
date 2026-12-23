# ability_effect_component

> 要約: アビリティのプレハブエンティティに必ず付くコンポーネント。アビリティのライフサイクルを扱い、`Context` と `Ability` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
    OnBeginUse<native_callable><protected>()<transacts>:void = external {}

    OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void

    EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}

    Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}

    CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}

    var<protected> Context<native><public>:?ability_context = external {}

    var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}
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

## 実機での挙動
- 確認済み（v44.00 実機、GetComponent と呼ばれた順の 2 方向）: 自作の `ability_effect_component` を効果の entity（`ability_effect`）で動かすには、既定の `AbilityComponent` を `RemoveFromEntity()` してから自作のものを `AddComponents` する。こうすると `Use` で `OnBeginUse`、`Cancel[ability_ended{}]` で `CanCancel` → `OnEndUse(ability_ended)` の順に呼ばれる。
- 片側だけ確認（v44.00 実機）: 既定の component を外さずに `AddComponents` しても付かない（`GetComponent[自作の型]` が失敗、component の数は 1 のまま）。`ability_effect{AbilityComponent := 自作}` と書くとフィールドは自作のものになるが、entity には付かず（`GetComponent` は失敗）、`OnBeginUse` も呼ばれない。
- 片側だけ確認（v44.00 実機）: 外して付け直した後も、フィールド `AbilityComponent` は外した既定の component を指したまま。自作のものは `GetComponent[自作の型]` で取る。
