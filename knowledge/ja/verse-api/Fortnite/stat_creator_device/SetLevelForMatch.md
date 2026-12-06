# stat_creator_device.SetLevelForMatch

> 要約: マッチのステートレベルを更新する。*Number of Levels* が 0 より大きく、*Scope* が *Match* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Level for the match.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* .
# Altering stat Level will set the Match's stat Value to 0.
SetLevelForMatch<public>(Level:int)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- レベルを変えると、マッチのステート値は 0 になる。
