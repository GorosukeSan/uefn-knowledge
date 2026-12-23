# trigger_base_device.GetTransmitDelay

> 要約: トリガー後、他の外部デバイスにトリガーされたことを通知するまでに経過する必要のある時間（秒）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
GetTransmitDelay<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、読み返しと、イベントが遅れて届く）: `GetResetDelay / GetTransmitDelay の既定 → SetTransmitDelay(0.5) → 読み返し → Trigger の 0.2 秒後と 0.8 秒後のイベント数 → 0 に戻す` → `resetDefault=0.000000 transmitDefault=0.000000 set0.5=0.500000 eventsAt0.2=0 eventsAt0.8=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettransmitdelay_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("通知までの待ち {Device.GetTransmitDelay()} 秒")
```
