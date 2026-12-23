# hud_message_device.GetDisplayTime

> 要約: HUDメッセージを表示する時間（秒）を返す。`0.0`は表示し続けることを意味する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
GetDisplayTime<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、既定・代表値・負の値を読み返し）: `既定 / SetDisplayTime(4.0) / (-2.0) の後の GetDisplayTime` → `default=5.000000 set4=4.000000 setNeg=-1.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# HUDメッセージを表示する時間（秒）を返す。`0.0`は表示し続けることを意味する。
getdisplaytime_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetDisplayTime()
        Print("GetDisplayTime の値: {Value}")
```
