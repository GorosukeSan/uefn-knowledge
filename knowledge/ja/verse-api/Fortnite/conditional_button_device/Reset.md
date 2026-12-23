# conditional_button_device.Reset

> 要約: 押す時間を最初の値に戻す。キーアイテムの必要数は戻らない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets this device to its original settings.
(/Fortnite.com/Devices/conditional_button_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetItemCountRequired(0, 4) / SetInteractionTime(2.5) → Reset → Get` → `required0=4 time=0.000000`
- 片側だけ確認（v44.00 実機）: `何も変えずに Reset し、操作時間と必要数が動くか見る（変更後ではなく置いたまま）` → `untouched Reset: time=0.000000->0.000000 required0=1->1 required1=1->1`
- 片側だけ確認（v44.00 実機）: `別の番号（1）の必要数と別の操作時間（1.5）を変えて Reset し、残り必要数も見る` → `time 0.000000->1.5->0.000000 required0=1->1 required1=1->3->3 remaining1=3`
<!-- CHK:BEGIN -->

## 注意点
- 何も変えずに Reset しても、操作時間・必要数は変わらなかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 押す時間を最初の値に戻す。キーアイテムの必要数は戻らない。
reset_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
