# stat_creator_device.GetLevel

> 要約: `Agent`（または `Team`）のステートレベルを返す。*Number of Levels* が 0 より大きく、*Scope* が *Player* で、`Agent` がデバイスの要件チェックを満たす場合に成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns stat Level for `Agent`.
# Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Player*
# and `Agent` passes the requirement checks on the device.
GetLevel<public>(Agent:agent)<transacts><decides>:int = external {}

# Returns stat Level for `Team`.
# Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Team*
# and the `Team` passes the requirement checks on the device.
GetLevel<public>(Team:team)<transacts><decides>:int = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
