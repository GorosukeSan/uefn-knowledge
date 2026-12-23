# item_component.GetParentInventory

> 要約: アイテムが入っているインベントリを返す。入っていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory.
GetParentInventory<native><final><public>()<decides><reads>:inventory_component
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddItem の前後で GetParentInventory` → `before=none after=Inv`
- 片側だけ確認（v44.00 実機）: `AddItem → RemoveItem 後の GetParentInventory と item の親 entity` → `inInv=Inv afterRemove=none parentEntity=none`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Owner(Item:item_component)<reads>:?inventory_component =
    if (Inv := Item.GetParentInventory[]):
        option{Inv}
    else:
        false
```
