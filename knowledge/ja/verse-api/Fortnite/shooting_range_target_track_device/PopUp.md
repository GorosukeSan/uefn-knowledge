# shooting_range_target_track_device.PopUp

> 要約: トラックに取り付けられたターゲットを倒れた状態（非アクティブ）から直立した状態（アクティブ）へ遷移させる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active)
PopUp<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PopDown → イベントを購読して PopUp` → `popUp=1 popDown=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

popup_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.PopUp()
```
