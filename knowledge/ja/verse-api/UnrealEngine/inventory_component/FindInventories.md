# inventory_component.FindInventories

> 要約: このインベントリの中にある（入れ子の）インベントリを generator で返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れ子のインベントリを 1 つ持つ Inv で FindInventories と GetInventories の数` → `find=1 get=1 subAdded=ok`
