# gameplay_camera_device.RemoveFrom

> 要約: カメラを`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
RemoveFrom<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `固定点 → orbit の順に AddTo（スタック）、orbit を外す、両方外す` → `stack before[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1] fixedThenOrbit[view-root=(-48,72,-96) yaw=0 pitch=0 cams=1] removeOrbit[view-root=(-3003,-103,3554) yaw=0 pitch=0 cams=1] removeBoth[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラを`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
removefrom_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFrom(Agent)
```
