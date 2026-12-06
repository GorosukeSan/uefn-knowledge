# fort_inventory_component.GetMaxSlots

> 要約: Fortnite のインベントリの最大スロット数。上限なしなら失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# Returns the total number of slots in this inventory.
GetMaxSlots<native><public>()<decides><reads>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `プレイヤーの fort_inventory_component の GetMaxSlots` → `fail(no limit?)`
