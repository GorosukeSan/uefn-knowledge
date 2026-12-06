# hud_message_device.GetDisplayTime

> 要約: HUDメッセージを表示する時間（秒）を返す。`0.0`は表示し続けることを意味する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
GetDisplayTime<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
