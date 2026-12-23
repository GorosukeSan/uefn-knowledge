# ability_effect

> 要約: アビリティやゲームプレイのロジックを一か所で扱うためのプレハブ（`entity` を継承）。`AbilityComponent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
    AbilityComponent<native><public>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<native><public>:ability_effect_component = external {}` |  |

## 実機での挙動
- v44.00: 自作の `ability_effect_component` を効果の entity（`ability_effect`）で動かすには、既定の `AbilityComponent` を `RemoveFromEntity()` してから自作のものを `AddComponents` する。こうすると `Use` で `OnBeginUse`、`Cancel[ability_ended{}]` で `CanCancel` → `OnEndUse(ability_ended)` の順に呼ばれる。
- v44.00: 既定の component を外さずに `AddComponents` しても付かない（`GetComponent[自作の型]` が失敗、component の数は 1 のまま）。`ability_effect{AbilityComponent := 自作}` と書くとフィールドは自作のものになるが、entity には付かず（`GetComponent` は失敗）、`OnBeginUse` も呼ばれない。
- v44.00: 外して付け直した後も、フィールド `AbilityComponent` は外した既定の component を指したまま。自作のものは `GetComponent[自作の型]` で取る。
