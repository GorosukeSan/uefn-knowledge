# fort_vehicle.SetFuelUsageDriving

> 要約: 運転中に1秒あたり消費する燃料の量を設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets amount of fuel used per second while driving.
SetFuelUsageDriving<public>(Value:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
