# fort_locomotion_component.SetAirControl

> 要約: 空中での制御のしやすさ（エアコントロール）を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetAirControl<native><public>(NewAirControl:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_locomotion_component.SetAirControl(0.5) → AirControl を読み返す → 戻す` → `before=0.950000 afterSet=0.500000 restored=0.950000`
