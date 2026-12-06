# navigation_action_success_type

> 要約: ナビゲーションアクションが成功した結果の種類を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_success_type<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Reached  # The destination has been reached.
PartiallyReached  # The destination was partially reached (the destination is currently not reachable).
```
