# fort_ability_status_effect_removal_point

> 要約: タイムライン上の一点でステータス効果を取り除く要素。`fort_ability_timeline_element_point` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_removal_point<native><public> := class<final>(fort_ability_timeline_element_point):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StatusEffects` `@editable` | `StatusEffects<native><public>:[]concrete_subtype(fort_ability_status_effect_point) = external {}` |  |
