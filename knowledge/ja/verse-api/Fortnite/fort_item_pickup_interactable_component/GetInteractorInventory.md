# fort_item_pickup_interactable_component.GetInteractorInventory

> 要約: `Agent` の `inventory_component` を返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 挙動のまとめ
- プレイヤーで呼ぶと、種類の付かない根の inventory_component が返った。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetInteractorInventory[P] が返すインベントリの種類` → `interactorInventory=plain`
