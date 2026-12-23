# inventory_component.OnReceive

> 要約: シーンのイベントを受け取る（アイテムの問い合わせイベントを処理する）。protected なので、外からは entity の SendDown / SendUp で届ける。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
OnReceive<override><native>(SceneEvent:scene_event):logic
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- item の entity に付けた component には、AddItem の問い合わせ（add_item_query_event）が 1 回も届かなかった（addQ=0）。digest の「item の entity から下へも送る」と合わない（片側だけ確認）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリ付き entity に関係ないイベントを SendDown / SendUp したときの consumed` → `sendDown(probe_event)=false sendUp(probe_event)=false itemsAfter=0`
- 片側だけ確認（v44.00 実機）: `インベントリの entity に付けた component が受ける問い合わせイベント（Add → Equip → Unequip → Remove）` → `spyOnInventoryEntity: find=0:- addQ=2(mine) removeQ=1 equipQ=1 unequipQ=1`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onreceive_example := class(inventory_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        # 既定の処理に任せる
        (super:)OnReceive(SceneEvent)
```
