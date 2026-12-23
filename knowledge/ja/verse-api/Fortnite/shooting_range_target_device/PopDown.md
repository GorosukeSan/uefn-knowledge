# shooting_range_target_device.PopDown

> 要約: ターゲットを直立した状態（アクティブ）から倒れた状態（非アクティブ）へ遷移させる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Causes a target to transition from standing upright (active) to lying flat (inactive).
PopDown<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

popdown_example := class(creative_device):
    @editable
    Device:shooting_range_target_device = shooting_range_target_device{}

    OnBegin<override>()<suspends>:void =
        # ターゲットを倒す。
        Device.PopDown()
```
