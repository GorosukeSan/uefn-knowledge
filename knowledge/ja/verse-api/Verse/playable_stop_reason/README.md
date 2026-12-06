# playable_stop_reason

> 要約: playable が止まった理由（Explicit = Stop を呼んだ、Finished = 終わりまで進んだ）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Enum used to describe why a playable stopped.
playable_stop_reason<public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Explicit  # Stopped because Stop() was called.
Finished  # Stopped when naturally finished.
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EndSeconds 0.3 の timer を Play して 0.6 秒待つ（終わりで止まるか・StopEvent の理由）` → `end0.3 after0.6s seconds=0.300000 playing=false paused=false stops=[Finished]`
