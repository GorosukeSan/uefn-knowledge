# timer.GetRemainingSeconds

> 要約: Returns the number of seconds remaining before this timer reaches EndSeconds, accounting for play direction but not PlayRate.If GetSeconds() is beyond EndSeconds in the direction of (StartSeconds -> EndSeconds), a negative value will be returned.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Returns the number of seconds remaining before this timer reaches EndSeconds, accounting for play direction but not PlayRate.If GetSeconds() is beyond EndSeconds in the direction of (StartSeconds -> EndSeconds), a negative value will be returned.
GetRemainingSeconds<final><public>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
（未検証）
