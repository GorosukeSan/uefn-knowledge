# teleporter_device.ResetLinkToTarget

> 要約: 現在選択されている目的地のテレポーターをリセットし、条件に合う目的地を選び直す。対象が *Teleporter Group* の場合は、そのグループ内からランダムに選ばれることがある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporter Group*, this may be another randomly chosen `teleporter_device` from that group.
ResetLinkToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
