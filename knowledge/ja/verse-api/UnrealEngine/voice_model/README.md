# voice_model

> 要約: ペルソナがテキストを音声に変換するときの声を表す抽象基底クラス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# The persona voice used when converting text-to-voice
voice_model<native><public> := class<abstract><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
