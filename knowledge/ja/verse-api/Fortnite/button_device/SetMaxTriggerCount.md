# button_device.SetMaxTriggerCount

> 要約: ボタンが無効になるまでに操作できる最大回数を設定する。`MaxCount` は `0` から `10000` で、`0` は無制限。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the maximum amount of times this button can be interacted with before it will be disabled.
# * `MaxCount` must be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `MaxCount` は0〜10000
