# guard_alert_level

> 要約: Fortnite ガードの警戒レベルを表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Unaware  # The guard has not detected any hostile target.
Suspicious  # The guard has seen a hostile target but hasn't identified it yet.
LostTarget  # The guard has identified a hostile target but can't see it any more.
Alerted  # The guard has identified a hostile target.
```
