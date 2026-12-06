# fort_skydive_component.SetFreeFallTerminalVelocity

> 要約: FreeFallTerminalVelocity を設定する（公開フィールド FreeFallTerminalVelocity で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetFreeFallTerminalVelocity<native><public>(NewFreeFallTerminalVelocity:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetFreeFallTerminalVelocity(-4000.0) → FreeFallTerminalVelocity を読み返す → 戻す` → `before=1200.000000 afterSet=0.000000 restored=1200.000000`
