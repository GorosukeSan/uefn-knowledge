# fort_skydive_component.SetDivingTerminalVelocity

> 要約: DivingTerminalVelocity を設定する（公開フィールド DivingTerminalVelocity で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetDivingTerminalVelocity<native><public>(NewDivingTerminalVelocity:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetDivingTerminalVelocity(-5000.0) → DivingTerminalVelocity を読み返す → 戻す` → `before=6000.000000 afterSet=0.000000 restored=6000.000000`
