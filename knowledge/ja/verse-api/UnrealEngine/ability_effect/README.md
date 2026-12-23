# ability_effect

> 要約: アビリティやゲームプレイのロジックを一か所で扱うためのプレハブ（`entity` を継承）。`AbilityComponent` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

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
- 確認済み（v44.00 実機、GetComponent と呼ばれた順の 2 方向）: 自作の `ability_effect_component` を効果の entity（`ability_effect`）で動かすには、既定の `AbilityComponent` を `RemoveFromEntity()` してから自作のものを `AddComponents` する。こうすると `Use` で `OnBeginUse`、`Cancel[ability_ended{}]` で `CanCancel` → `OnEndUse(ability_ended)` の順に呼ばれる。
- 片側だけ確認（v44.00 実機）: 既定の component を外さずに `AddComponents` しても付かない（`GetComponent[自作の型]` が失敗、component の数は 1 のまま）。`ability_effect{AbilityComponent := 自作}` と書くとフィールドは自作のものになるが、entity には付かず（`GetComponent` は失敗）、`OnBeginUse` も呼ばれない。
- 片側だけ確認（v44.00 実機）: 外して付け直した後も、フィールド `AbilityComponent` は外した既定の component を指したまま。自作のものは `GetComponent[自作の型]` で取る。
