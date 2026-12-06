# button_device.GetMaxTriggerCount

> 要約: ボタンが無効になるまでに操作できる最大回数を返す。`0` から `10000` の範囲で、`0` は無制限。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the maximum amount of times this button can be interacted with before it will be disabled.
# * `GetTriggerMaxCount` will be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
GetMaxTriggerCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
