# physics_boulder_device.ReleaseRollingBoulder

> 要約: 土台の上にボルダーがあれば転がし始める。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Releases the boulder sitting on the base, if there is one.
ReleaseRollingBoulder<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
