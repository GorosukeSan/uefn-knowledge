# fort_inventory_weapon_hotbar_component.SetMaxSlots

> 要約: 武器ホットバーのスロット総数を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# Sets the total number of slots.
SetMaxSlots<native><public>(InNumSlots:int):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 実際に入る数も枠どおり: 既定 5 枠では 5 個、10 枠では 10 個、20 枠では 20 個入り、それを超える AddItem はエラー（確認済み（v44.00 実機）: 読み返しと実際の数の 2 方向）。
- HUD のホットバーは 10 枠にしても 5 枠のまま表示された（スクリーンショット 1 枚）。6〜10 個目はマウスホイール・数字キーで選べない（人がプレイ画面で確認）。選ぶには Verse の `item_component.Equip` か自前の UI が要る。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `武器ホットバーの SetMaxSlots(3 / 0 / -1) → GetMaxSlots、元に戻す` → `old=5 set3=3 set0=0 setMinus1=0 restored=5`
- 片側だけ確認（v44.00 実機）: `武器ホットバーを 1 枠にして、アサルトライフルを 2 つ AddItem（2 つ目が断られるか）` → `max1: first=ok second=error secondWhere=none`
- 片側だけ確認（v44.00 実機）: `2 つ入れてから SetMaxSlots(1)（入っているものは残るか）と CanAddItem` → `2itemsThenMax1: itemsKept=1 canAddMore=ok`
- 片側だけ確認（v44.00 実機）: `SetMaxSlots(6〜12・15・20・100・1000・0・-5) → GetMaxSlots の読み返し` → `set->get: 6->6 7->7 8->8 9->9 10->10 11->11 12->12 15->15 20->20 100->100 1000->1000 0->0 -5->0 restored=5`
- 片側だけ確認（v44.00 実機）: `10 枠にしてアサルトライフルを 1 つずつ 12 回 AddItem（何個入るか）` → `max10 add12: adds=ooooooooooxx ok=10 items=10`
- 片側だけ確認（v44.00 実機）: `比べるため、既定の枠のまま 7 回 AddItem` → `defaultSlots=5 add7: adds=oooooxx ok=5 items=5`
- 片側だけ確認（v44.00 実機）: `10 枠にして、プレイヤーの根のインベントリから AddItemDistribute を 12 回（どこに入るか）` → `max10 rootDistribute12: o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon x:none x:none  weaponItemsBeforeCleanup? after=0`
- 片側だけ確認（v44.00 実機）: `10 枠に 10 個入れて、10 個目を Equip` → `max10 fill: adds=oooooooooo ok=10 items=10 equip10th: ok isEquipped=t equipped=1`
- 片側だけ確認（v44.00 実機）: `10 個入れてから SetMaxSlots(6)（入っていた 4 つはどうなるか）` → `10 items then SetMaxSlots(6): items=6 slots=5 where=[weapon weapon weapon weapon weapon weapon world world world world ] canAddMore=ok`
- 片側だけ確認（v44.00 実機）: `20 枠にして 22 回 AddItem（10 を超える枠）` → `max20 add22: adds=ooooooooooooooooooooxx ok=20 items=20`
- 片側だけ確認（v44.00 実機）: `10 枠・10 個入りのまま残す（HUD の確認用。片付けない）` → `left for HUD: slots=10 adds=oooooooooo ok=10 items=10`
- 片側だけ確認（v44.00 実機）: `SetMaxSlots(10) の後にアサルトライフル 10 個 → 画面と、ApplyInput の One〜Zero・MouseScrollDown 11 回で装備される番号（0 から）` → `items=10`

## 例
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器ホットバーのスロット総数を設定する。
setmaxslots_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_inventory_weapon_hotbar_component]):
            Comp.SetMaxSlots(1)
```
