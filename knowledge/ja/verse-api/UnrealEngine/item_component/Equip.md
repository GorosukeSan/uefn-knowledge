# item_component.Equip

> 要約: アイテムを装備する。結果は result。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to equip this item within the inventory it is currently in.
# Fails if not in an inventory or if equip_item_query_event contains any errors after querying.
Equip<final><native><public>()<transacts>:result(false, []equip_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 2 回続けて Equip しても 2 回とも成功し、EquipItemEvent は 1 回だけ（確認済み（v44.00 実機）: 2 回目も成功）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリに入れた item を Equip` → `equip=ok isEquipped=true equippedItems=1`
- 片側だけ確認（v44.00 実機）: `インベントリに入れていない item を Equip` → `equipOutsideInventory=error`
- 片側だけ確認（v44.00 実機）: `Equip を 2 回（2 回目の結果とイベントの回数）` → `first=ok second=ok events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Wear(Item:item_component)<transacts>:void =
    R := Item.Equip()
    if (Errors := R.GetError[]):
        Print("equip failed: {Errors.Length}")
    else:
        Print("equipped")
```
