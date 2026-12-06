# held_item_template

> 要約: クリエイター側でカスタマイズできる手持ちアイテムの `entity` プレハブ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4230}
# The entity prefab for a creator customizable held item
held_item_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4230}`（v42.30 以降にアップロードしたプロジェクトで使える）
