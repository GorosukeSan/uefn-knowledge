# item_component.OnEndSimulation

> 要約: アイテムがシーンから出るときの処理。AddItem したアイテムを RemoveFromParent しても、インベントリの中身には残る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
OnEndSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddItem したアイテム entity を RemoveFromParent` → `before=1 afterRemoveFromParent: invItems=1 parentInv=none`
- 片側だけ確認（v44.00 実機）: `別の外し方と並べる: 同じインベントリの 3 つのアイテムを Drop[] / RemoveItem / RemoveFromParent で外し、それぞれの後の GetItems と親インベントリを読む` → `before=3 | Drop[]=ok: getItems=2 parentInv=none | RemoveItem=ok: getItems=1 parentInv=none | RemoveFromParent on the 3rd: getItems=1 parentInv=none`
- 片側だけ確認（v44.00 実機）: `別の観察手段と別の外し方: RemoveFromParent の後を FindItems / 型付き GetItems / CanRemoveItem で読み、残った分に RemoveItem する。インベントリ側の entity を外した場合も` → `after item entity RemoveFromParent: findItems=1 getItemsTyped=1 canRemove=ok entityParent=none | then RemoveItem on it=ok: getItems=0 | inventory entity removed instead: getItems=1 parentInv=Inv itemEntityParent=has`
- 片側だけ確認（v44.00 実機）: `装備した item ごとインベントリの entity を RemoveFromParent` → `inventoryEntityRemoved: parentInv=has equipped=f events: add=1 remove=0 equip=1 unequip=1 changeInv=2(Inv->none) changeEq=2(f)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(item_component):
    OnEndSimulation<override>():void =
        Print("item ending")
        (super:)OnEndSimulation()
```
