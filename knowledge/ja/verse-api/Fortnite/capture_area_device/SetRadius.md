# capture_area_device.SetRadius

> 要約: 占領エリアの半径（m）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Capture Radius* (in meters) of the capture area.
SetRadius<public>(Radius:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetRadius(7.0) → GetRadius、元に戻す` → `before=0.250000 after=5.000000`
- 片側だけ確認（v44.00 実機）: `1.0 / 3.0 / 5.0 / 10.0 / 20.0 を順に入れて読み、少し待って読み直し、最後に元の値へ戻す` → `initial=0.250000 1.000000->1.000000 3.000000->3.000000 5.000000->5.000000 10.000000->5.000000 20.000000->5.000000 late=5.000000 restored=0.250000`
<!-- CHK:BEGIN -->

## 注意点
- 7.0 を設定しても GetRadius は 5.0 を返した。
- 1.0・3.0・5.0 はそのまま返り、10.0・20.0 は 5.0 が返った。少し待っても同じだった。元の値（0.25）は書き戻せた。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 占領エリアの半径（m）を設定する。
setradius_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetRadius(800.0)
```
