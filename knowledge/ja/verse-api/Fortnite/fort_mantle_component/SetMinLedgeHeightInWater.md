# fort_mantle_component.SetMinLedgeHeightInWater

> 要約: MinLedgeHeightInWater を設定する（公開フィールド MinLedgeHeightInWater で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_mantle_component.SetMinLedgeHeightInWater(40.0) → MinLedgeHeightInWater を読み返す → 戻す` → `before=140.000000 afterSet=40.000000 restored=140.000000`
