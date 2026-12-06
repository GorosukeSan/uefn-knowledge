# fort_jump_component.SetJumpChainVelocityScalars

> 要約: 連続ジャンプごとの速度倍率を `[]float` で設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_jump_component.SetJumpChainVelocityScalars(array{1.0, 1.5}) → JumpChainVelocityScalars を読み返す → 戻す` → `before=[1.000000,1.000000,0.750000,0.500000,0.250000] afterSet=[1.000000,1.500000] restored=[1.000000,1.000000,0.750000,0.500000,0.250000]`
