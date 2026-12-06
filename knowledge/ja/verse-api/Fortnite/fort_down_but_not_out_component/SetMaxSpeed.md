# fort_down_but_not_out_component.SetMaxSpeed

> 要約: ダウン状態での最大移動速度を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMaxSpeed<native><public>(NewMaxSpeed:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_down_but_not_out_component.SetMaxSpeed(150.0) → MaxSpeed を読み返す → 戻す` → `before=168.000000 afterSet=150.000000 restored=168.000000`
