# debug_draw.ClearChannel

> 要約: そのチャンネルの描画をすべて消す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Clears all debug draw for the channel.
ClearChannel<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Persistent で描き、同じチャンネルの別 debug_draw から ClearChannel` → `no error`
