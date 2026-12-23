# gameplay_camera_device.AddTo

> 要約: カメラを`Agent`のカメラスタックに追加し、アクティブなカメラにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
AddTo<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。
- カメラのデバイスは Scene Graph の `camera_director_component` とは別の仕組みに見える（プレイヤーの子孫の camera_component の数は 1 のまま）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `一人称のデバイスで AddTo → 1 秒後の視点 → RemoveFrom → 1 秒後` → `first_person: before[view-root=(81,73,77) yaw=160 pitch=0 cams=1] addTo[view-root=(4,73,9) yaw=160 pitch=0 cams=1] removeFrom[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1]`
- 片側だけ確認（v44.00 実機）: `固定点のデバイスで AddTo → 視点 → RemoveFrom` → `fixed_point: before[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] addTo[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeFrom[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1]`
- 片側だけ確認（v44.00 実機）: `orbit のデバイスで AddTo → 視点 → RemoveFrom` → `orbit: before[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1] addTo[view-root=(-50,73,-100) yaw=0 pitch=0 cams=1] removeFrom[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1]`
- 片側だけ確認（v44.00 実機）: `Perspective のデバイスで AddTo → 視点 → RemoveFrom` → `fixed_angle: before[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1] addTo[view-root=(0,1160,-507) yaw=0 pitch=0 cams=1] removeFrom[view-root=(-40,124,-256) yaw=0 pitch=0 cams=1]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラを`Agent`のカメラスタックに追加し、アクティブなカメラにする。
addto_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddTo(Agent)
```
