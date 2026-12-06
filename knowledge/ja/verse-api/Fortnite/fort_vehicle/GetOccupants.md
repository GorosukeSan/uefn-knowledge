# fort_vehicle.GetOccupants

> 要約: 乗り物に乗っているすべての`agent`を配列で返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an array with all `agent` currently occupying the vehicle.
GetOccupants<public>()<reads>:[]agent
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
