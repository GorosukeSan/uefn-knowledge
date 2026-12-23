# video_player_device.EndForAll

> 要約: アイランド上のこの種類のストリーミングデバイスをすべてオフにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Turns off all streaming devices of this type on the island.
EndForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

endforall_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        # この種類のストリーミングデバイスをすべて止める。
        Device.EndForAll()
```
