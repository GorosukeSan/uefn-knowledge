# fort_vehicle.GetSeats

> 要約: `fort_vehicle`のすべての`fort_vehicle_seat`を配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an array of all `fort_vehicle_seat`s in the `fort_vehicle`.
GetSeats<public>()<reads>:[]fort_vehicle_seat
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
