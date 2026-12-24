# trigger_base_device.Reset

> 要約: 作動した回数を数え直して、上限まで使い切ったトリガーをまた鳴らせるようにします。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
(/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
v44.00で上限を2にして3回鳴らすと、作動したのは2回で、残りは`0`でした。`Reset()`の後は残りが2に戻り、次の`Trigger()`で作動しました。digestのコメントには「`0`に戻る」とありますが、このときの残りは上限と同じ値です。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 作動した回数を数え直す
        Device.Reset()
```
