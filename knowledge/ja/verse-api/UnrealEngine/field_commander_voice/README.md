# field_commander_voice

> 要約: ペルソナの音声合成に使う声モデル `field_commander_voice`（`voice_model` を継承）。声質は「Comic, Med, Natural」。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Comic, Med, Natural
field_commander_voice<public> := class<final>(voice_model):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
