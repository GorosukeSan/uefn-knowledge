# powerup_device.GetRemainingTime

> 要約: `Agent`に効果が適用されていれば、その残り時間を返す。効果が無期限なら-1.0、`Agent`に効果がなければ0.0を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
# Returns -1.0 if the effect has an infinite duration.
# Returns 0.0 if the `Agent` does not have the effect applied.
GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
