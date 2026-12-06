# fort_reticle_ability_target_query

> 要約: レティクルを基準に探すアビリティのターゲットクエリ。`ability_target_query` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_reticle_ability_target_query<native><public> := class<concrete>(ability_target_query):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Targets` `@editable` | `Targets<native><public>:[]fort_target_query_affiliation = external {}` |  |
| `Range` `@editable` | `Range<native><public>:float = external {}` |  |
