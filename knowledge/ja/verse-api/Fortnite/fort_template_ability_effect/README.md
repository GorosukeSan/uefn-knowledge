# fort_template_ability_effect

> 要約: アビリティとゲームプレイのロジックを一か所で扱うためのプレハブ。`ability_effect` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Prefab to provide a central location for handling desired ability and gameplay logic.
fort_template_ability_effect<native><public> := class<concrete>(ability_effect):
    AbilityComponent<override>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<override>:ability_effect_component = external {}` |  |
