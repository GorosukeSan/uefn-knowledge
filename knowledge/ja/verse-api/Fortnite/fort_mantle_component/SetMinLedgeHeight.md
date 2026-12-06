# fort_mantle_component.SetMinLedgeHeight

> 要約: MinLedgeHeight を設定する（公開フィールド MinLedgeHeight で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_mantle_component.SetMinLedgeHeight(70.0) → MinLedgeHeight を読み返す → 戻す` → `before=245.000000 afterSet=70.000000 restored=245.000000`
