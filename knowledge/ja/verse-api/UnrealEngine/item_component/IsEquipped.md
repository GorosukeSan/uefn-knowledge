# item_component.IsEquipped

> 要約: 装備中なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Succeeds if this item is considered currently within an inventory and equipped.
IsEquipped<native><final><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリの外 / 装備中 / 装備したまま RemoveItem した後の IsEquipped` → `outside=false equipped=true afterRemoveFromInventory=false`
- 片側だけ確認（v44.00 実機）: `装備したまま別のインベントリへ AddItem で移したあとの IsEquipped` → `equippedInA=t afterMoveToB=f bEquipped=0`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Item:item_component):void =
    if (Item.IsEquipped[]):
        Print("equipped")
    else:
        Print("not equipped")
```
