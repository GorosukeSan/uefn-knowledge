# stat_creator_device.SetLevel

> 要約: `Agent`（または `Team`）のステートレベルを更新する。*Number of Levels* が 0 より大きく、*Scope* が *Agent* の場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates stat Level for `Agent`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*.
# Altering stat Level will set `Agent`'s stat Value to 0.
SetLevel<public>(Agent:agent, Level:int)<transacts><decides>:void = external {}

# Updates stat Level for `Team`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Team*.
# Altering stat Level will set `Team`'s stat Value to 0.
SetLevel<public>(Team:team, Level:int)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- レベルを変えると、そのステート値は 0 になる。
