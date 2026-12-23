# capture_area_device.SetHeight

> 要約: 占領エリアの高さ（m）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Capture Height* (in meters) of the capture area.
SetHeight<public>(Height:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetHeight(6.0) → GetHeight、元に戻す` → `before=0.250000 after=5.000000`
- 片側だけ確認（v44.00 実機）: `1.0 / 3.0 / 5.0 / 10.0 / 20.0 を順に入れて読み、少し待って読み直し、最後に元の値へ戻す` → `initial=0.250000 1.000000->1.000000 3.000000->3.000000 5.000000->5.000000 10.000000->5.000000 20.000000->5.000000 late=5.000000 restored=0.250000`
- 片側だけ確認（v44.00 実機）: `高さと半径を同時に 8.0 にして読み、元の値をそのまま書き戻して往復する` → `set8: height=0.250000->5.000000 radius=0.250000->5.000000 | writeBack height=0.250000 radius=0.250000`
<!-- CHK:BEGIN -->

## 注意点
- 6.0 を設定しても GetHeight は 5.0 を返した。
- 1.0・3.0・5.0 はそのまま返り、10.0・20.0 は 5.0 が返った。少し待っても同じだった。元の値（0.25）は書き戻せた。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領エリアの高さ（m）を設定する。
setheight_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetHeight(400.0)
```
