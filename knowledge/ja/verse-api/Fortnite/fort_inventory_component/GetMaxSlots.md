# fort_inventory_component.GetMaxSlots

> 要約: Fortnite のインベントリの最大スロット数。上限なしなら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# Returns the total number of slots in this inventory.
GetMaxSlots<native><public>()<decides><reads>:int
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 挙動のまとめ
- v44.00 の既定: 武器ホットバー 5、種類の付かない fort 30、建築 4、収集 1。通貨・素材・弾薬・罠と、もう 1 つの種類の付かない fort は失敗（確認済み（v44.00 実機）: 2 回のセッション）。
- v43.12 ではプレイヤーの fort_inventory_component の GetMaxSlots が失敗した記録がある（どの種類で呼んだかが分からない）。

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `プレイヤーの fort_inventory_component の GetMaxSlots` → `fail(no limit?)`
- 片側だけ確認（v44.00 実機）: `GetMaxSlots（枠数）と、今入っているアイテム数を並べる` → ` fort(other)=30/1 build=4/4 harvest=1/1 weapon=5/0 currencies=fail/0 resources=fail/0 ammo=fail/0 fort(other)=fail/0 trap=fail/0`
- 片側だけ確認（v44.00 実機）: `枠が埋まっている収集ツールの枠（1/1）に AddItem（満杯で断られるか）` → `harvestFull(1/1) add=error slots=1`
- 片側だけ確認（v44.00 実機）: `武器ホットバーの既定の GetMaxSlots と、今入っている数` → `weaponDefault=5 items=0`

## 例
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Fortnite のインベントリの最大スロット数。上限なしなら失敗。
getmaxslots_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_inventory_component]):
            if (Value := Comp.GetMaxSlots[]):
                Print("GetMaxSlots の結果: {Value}")
            else:
                Print("GetMaxSlots が失敗した")
```
