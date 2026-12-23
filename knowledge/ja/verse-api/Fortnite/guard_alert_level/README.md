# guard_alert_level

> 要約: Fortnite ガードの警戒レベルを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
    # The guard has not detected any hostile target.
    Unaware
    # The guard has seen a hostile target but hasn't identified it yet.
    Suspicious
    # The guard has identified a hostile target but can't see it any more.
    LostTarget
    # The guard has identified a hostile target.
    Alerted
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）
