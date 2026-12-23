# held_item_template

> 要約: クリエイター側でカスタマイズできる手持ちアイテムの `entity` プレハブ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4230}
# The entity prefab for a creator customizable held item
held_item_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4230}`（v42.30 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `held_item_template{} を作っただけで付いている component と子 entity` → `kinds=[pickup,pose,other,mesh,other,other,other,item] descendants=0 hasItem=t`
- 片側だけ確認（v44.00 実機）: `held_item_template{} の component を型ごとに GetComponent で確かめる` → `twoInstancesDistinct=t pose=t pickup=t ability=f mesh=t transform=f`
- 片側だけ確認（v44.00 実機）: `held_item_template をシーンにそのまま置いた（拾える物になる）ときの状態` → `inWorld parentInv=none pos=(L=400.000000,U=0.000000,F=0.000000) pickupEnabled=t`
