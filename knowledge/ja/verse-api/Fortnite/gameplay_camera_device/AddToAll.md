# gameplay_camera_device.AddToAll

> 要約: カメラをすべての`Agent`のカメラスタックに追加し、アクティブなカメラにする。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
AddToAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- RemoveFromAll で元の三人称の視点（根から (−42, 68, −242)）に戻った（確認済み（v44.00 実機）: 足す向きと外す向きの 2 方向）。
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。
- プレイヤーが 1 人のセッションで確かめた（複数人は 未検証）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `固定点のデバイスで AddToAll → 視点 → RemoveFromAll` → `fixedPoint before[view-root=(-40,124,-256) yaw=0 pitch=0 cams=1] addToAll[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeFromAll[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラをすべての`Agent`のカメラスタックに追加し、アクティブなカメラにする。
addtoall_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddToAll()
```
