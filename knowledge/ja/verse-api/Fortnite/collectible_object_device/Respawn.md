# collectible_object_device.Respawn

> 要約: きっかけとなった `agent` 向けにオブジェクトを即座にリスポーンする。*Consume If Collected By* の設定の影響を受ける。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Immediately respawns the object for the instigating agent.
# This will be affected by the option *Consume If Collected By*.
(/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
