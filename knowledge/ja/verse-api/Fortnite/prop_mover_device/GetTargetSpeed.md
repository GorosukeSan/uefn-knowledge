# prop_mover_device.GetTargetSpeed

> 要約: プロップが目的地まで移動する速度（メートル毎秒）を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
GetTargetSpeed<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
