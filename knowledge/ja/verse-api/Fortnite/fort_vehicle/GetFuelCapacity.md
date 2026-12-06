# fort_vehicle.GetFuelCapacity

> 要約: 乗り物の最大燃料容量を返す。燃料を使う場合は1.0からInf、使わない場合は-1.0。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the maximum fuel capacity of the vehicle. If the vehicle uses fuel, this value will be between 1.0 and Inf. Otherwise, this value will be -1.0.
GetFuelCapacity<public>()<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
