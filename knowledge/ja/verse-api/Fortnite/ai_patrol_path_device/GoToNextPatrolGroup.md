# ai_patrol_path_device.GoToNextPatrolGroup

> 要約: `Patroller` に、既定の巡回パスグループではなく「次の巡回パスグループ」に従うよう命じる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
GoToNextPatrolGroup<public>(Patroller:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
