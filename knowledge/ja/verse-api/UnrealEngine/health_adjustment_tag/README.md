# health_adjustment_tag

> 要約: 体力調整を分類するタグの基底型（`tag` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base tag type categorizing health adjustments.
health_adjustment_tag<native><public> := class<epic_internal>(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- 実験的（`@experimental`）な機能。`<epic_internal>` のためユーザーコードからは直接使えない。
