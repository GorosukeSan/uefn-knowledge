# stackable_component.SetStackSize

> 要約: スタック数を設定する。負の値や MaxStackSize を超える値は無視される（変わらない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, stack size will not change.
SetStackSize<final><native><public>(NewStackSize:int)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Max=5 で 3 → -1 → 9 → 0 を順に SetStackSize` → `set3=3 setNeg=3 set9(max5)=3 set0=0`
