# fort_locomotion_component.SetJogSpeed

> 要約: JogSpeed を設定する（公開フィールド JogSpeed で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetJogSpeed<native><public>(NewJogSpeed:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_locomotion_component.SetJogSpeed(234.0) → JogSpeed を読み返す → 戻す` → `before=350.000000 afterSet=234.000000 restored=350.000000`
