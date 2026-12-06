# fort_boosted_jump_component.SetVerticalVelocity

> 要約: VerticalVelocity を設定する（公開フィールド VerticalVelocity で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_boosted_jump_component.SetVerticalVelocity(2000.0) → VerticalVelocity を読み返す → 戻す` → `before=80.000000 afterSet=2000.000000 restored=80.000000`
