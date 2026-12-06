# fort_jump_component.SetJumpChainInterval

> 要約: 連続ジャンプとして扱う間隔を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_jump_component.SetJumpChainInterval(0.7) → JumpChainInterval を読み返す → 戻す` → `before=1.000000 afterSet=0.700000 restored=1.000000`
