# health_pool_tag

> 要約: 体力プールの識別を表すタグ。プールの種類ごとにサブクラスを定義して使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Pool identity: define one subclass per pool type and set an instance as the pool's Tag.
# Conditional matching and result entries reference pools by it.
health_pool_tag<native><public> := class(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- 実験的（`@experimental`）な機能。
