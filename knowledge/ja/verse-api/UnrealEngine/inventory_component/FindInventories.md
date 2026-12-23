# inventory_component.FindInventories

> 要約: このインベントリの中にある（入れ子の）インベントリを generator で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 2930}
# Returns a list of all sub-inventories within this inventory and its descendant inventories.
FindInventories<native><final><public>()<reads>:generator(inventory_component)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 2930}`（v29.30 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 2 段（Inv > A > B）で FindInventories 2・GetInventories 1（確認済み（v44.00 実機）: 3 段で深さの分だけ増える）。
- `<reads>`。
- プレイヤーの根のインベントリの下には 9 つの fort インベントリ（GetInventories で 9）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れ子のインベントリを 1 つ持つ Inv で FindInventories と GetInventories の数` → `find=1 get=1 subAdded=ok`
- 片側だけ確認（v44.00 実機）: `Inv > A > B と 2 段に入れ子にして FindInventories / GetInventories` → `depth2: find=2 get=1`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CountAll(Bag:inventory_component)<transacts>:int =
    # 子孫のインベントリすべてを数える
    var Count:int = 0
    for (Inv : Bag.FindInventories()):
        set Count += 1
    Count
```
