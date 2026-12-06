# voice_channel.Chat_voice_channel_Variance

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
(/Verse.org/Chat/voice_channel:)Chat_voice_channel_Variance<private>(:member_info, :member_info, :member_info):tuple() = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `<private>` のためユーザーコードからは呼べない。
