# haylee_skye_voice

> 要約: ペルソナの音声合成に使う声モデル `haylee_skye_voice`（`voice_model` を継承）。声質は「Whimsical, Med, Natural」。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Whimsical, Med, Natural
haylee_skye_voice<public> := class<final><epic_internal>(voice_model):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- `<epic_internal>` のためユーザーコードからは使えない。
