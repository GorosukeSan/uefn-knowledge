# shooting_range_target_device.PopUp

> 要約: ターゲットを倒れた状態（非アクティブ）から直立した状態（アクティブ）へ遷移させる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Causes a target to transition from lying flat (inactive) to standing upright (active).
PopUp<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
