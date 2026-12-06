# ability_effect

> 要約: アビリティやゲームプレイのロジックを一か所で扱うためのプレハブ（`entity` を継承）。`AbilityComponent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<native><public>:ability_effect_component = external {}` |  |
