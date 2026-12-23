# gameplay_camera_device.RemoveFromAll

> 要約: カメラをすべての`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
RemoveFromAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddTo していないのに RemoveFrom / RemoveFromAll を呼ぶ` → `removeWithoutAdd before[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1] after[view-root=(-42,68,-242) yaw=0 pitch=0 cams=1]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# カメラをすべての`Agent`のカメラスタックから外す。アクティブだった場合は、スタックの次のカメラに切り替わる。
removefromall_example := class(creative_device):
    @editable
    Target:gameplay_camera_first_person_device = gameplay_camera_first_person_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RemoveFromAll()
```
