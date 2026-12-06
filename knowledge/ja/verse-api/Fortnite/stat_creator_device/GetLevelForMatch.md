# stat_creator_device.GetLevelForMatch

> 要約: マッチのステートレベルを返す。*Number of Levels* が 0 より大きく、*Scope* が *Match* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns stat Level for the match.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match*.
GetLevelForMatch<public>()<transacts><decides>:int = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
