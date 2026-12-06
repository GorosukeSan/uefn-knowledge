# healing_tag

> 要約: 調整やその結果エントリが回復であることを示す `health_adjustment_tag`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Categorizes an adjustment or result entry as healing.
healing_tag<native><public> := class(health_adjustment_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- 実験的（`@experimental`）な機能。
