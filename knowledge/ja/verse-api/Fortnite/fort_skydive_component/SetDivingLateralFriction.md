# fort_skydive_component.SetDivingLateralFriction

> 要約: DivingLateralFriction を設定する（公開フィールド DivingLateralFriction で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetDivingLateralFriction(0.3) → DivingLateralFriction を読み返す → 戻す` → `before=1.500000 afterSet=0.300000 restored=1.500000`
