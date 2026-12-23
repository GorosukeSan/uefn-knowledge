# item_component.Unequip

> 要約: 装備を外す。結果は result。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Attempts to unequip this item.
# Fails if not in an inventory, not currently equipped or if unequip_item_query_event contains any errors after querying.
Unequip<final><native><public>()<transacts>:result(false, []unequip_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 装備していないときの Unequip も成功する（エラーにならない）。digest の「装備していなければ失敗」と合わない（確認済み（v44.00 実機）: 2 回目も成功）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Equip → Unequip ×2` → `unequip=ok again=ok isEquipped=false`
- 片側だけ確認（v44.00 実機）: `装備していないときの Unequip と、装備後の Unequip のイベント` → `notEquipped=ok equipped=ok isEquipped=f events: add=1 remove=0 equip=1 unequip=1 changeInv=1(none->Inv) changeEq=2(f)`
- 片側だけ確認（v44.00 実機）: `インベントリの外の item で Unequip（エラーの数）` → `outsideInventory=error(1)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

TakeOff(Item:item_component)<transacts>:void =
    R := Item.Unequip()
    if (Errors := R.GetError[]):
        Print("unequip failed: {Errors.Length}")
    else:
        Print("unequipped")
```
