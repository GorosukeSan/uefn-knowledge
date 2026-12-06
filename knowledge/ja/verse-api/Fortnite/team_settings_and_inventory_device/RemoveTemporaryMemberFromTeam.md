# team_settings_and_inventory_device.RemoveTemporaryMemberFromTeam

> 要約: `agent` を一時チームから外し、一時チームに入る前に所属していたチームへ戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the `agent` from its Temporary Team.
# Decides based on whether the `agent` was on a Temporary Team.
# This will return them to the team they were on before they joined a Temporary Team
RemoveTemporaryMemberFromTeam<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
