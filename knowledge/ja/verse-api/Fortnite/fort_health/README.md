# fort_health

> 要約: Fortnite の「体力」ヘルスプールを表すクラス。識別は `fort_health_tag` に固定される。`health_pool_entry` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortHealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Health health pool; identity is fixed to fort_health_tag.
fort_health<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Tag` | `Tag<override>:health_pool_tag = external {}` |  |
