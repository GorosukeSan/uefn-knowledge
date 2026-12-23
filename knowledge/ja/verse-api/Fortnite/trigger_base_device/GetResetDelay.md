# trigger_base_device.GetResetDelay

> 要約: 再びトリガーできるようになるまでの時間（秒）を返す（`MaxTrigger` の回数が許す場合）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows).
GetResetDelay<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetResetDelay / GetTransmitDelay の既定 → SetTransmitDelay(0.5) → 読み返し → Trigger の 0.2 秒後と 0.8 秒後のイベント数 → 0 に戻す` → `resetDefault=0.000000 transmitDefault=0.000000 set0.5=0.500000 eventsAt0.2=0 eventsAt0.8=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getresetdelay_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("再発動までの待ち {Device.GetResetDelay()} 秒")
```
