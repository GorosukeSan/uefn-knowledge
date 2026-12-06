# teleporter_device.DeactivateLinkToTarget

> 要約: 有効なリンクを無効にする。現在の目的地のテレポーターは、エージェントをこの出発点へ戻せなくなる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
DeactivateLinkToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
