# move_to_result

> 要約: `MoveTo` の結果を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Results for `MoveTo`.
move_to_result<public> := enum:
```

## 値
```verse
DestinationReached  # The destination has been reached.
WillNotReachDestination  # The destination will not be reached. See debug log in UEFN for more info.
```
