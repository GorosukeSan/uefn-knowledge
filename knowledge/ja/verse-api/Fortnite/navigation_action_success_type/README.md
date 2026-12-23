# navigation_action_success_type

> 要約: ナビゲーションアクションが成功した結果の種類を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_success_type<native><public> := enum<open>:
    # The destination has been reached.
    Reached
    # The destination was partially reached (the destination is currently not reachable).
    PartiallyReached
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）
