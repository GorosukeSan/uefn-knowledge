# fort_vehicle.SetFuelRemaining

> 要約: 残り燃料を設定する。0.0から最大燃料容量の範囲に収められる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
SetFuelRemaining<public>(Amount:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
