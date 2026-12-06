# healing_event

> 要約: 回復として届けられる体力調整イベント（`health_adjustment_event` を継承）。受信側でキャストして区別する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as healing; cast to distinguish in OnReceive.
healing_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- 実験的（`@experimental`）な機能。
