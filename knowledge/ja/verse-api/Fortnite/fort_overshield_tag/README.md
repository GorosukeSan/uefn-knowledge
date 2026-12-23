# fort_overshield_tag

> 要約: Fortnite の「オーバーシールド」ヘルスプールを識別するタグ。`health_pool_tag` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortHealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Identity tag for the Fortnite Overshield health pool.
fort_overshield_tag<native><public> := class<final>(health_pool_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
