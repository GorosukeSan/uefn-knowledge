# gameplay_camera_device.Enable

> 要約: このデバイスを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables this device.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- Scene Graph のカメラ（`camera_director_component.AddCamera`）とは別の仕組み。プレイヤーの子孫の camera_component は 1 のまま。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `orbit で Disable → Enable を呼んで戻るか` → `orbit Disable->Enable returned`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを有効にする。
enable_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
