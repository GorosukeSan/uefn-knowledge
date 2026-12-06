# tracker_device.HasReachedTarget

> 要約: agent の値が目標に届いていれば成功する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Is true if `Agent` has reached the *TargetValue* for the tracker.
HasReachedTarget<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTarget(2) → SetValue(P, 1) / (P, 2) ごとに HasReachedTarget[P]` → `value1=false value2=true`
