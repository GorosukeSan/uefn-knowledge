# fort_vehicle.GetDrivers

> 要約: 乗り物の現在の運転手を`[]agent`で返す。通常は1人。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an array with all the current drivers of the vehicle, which is usually a single agent.
GetDrivers<public>()<reads>:[]agent
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
