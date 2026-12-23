# video_player_device.Seek

> 要約: *Triggered Seek Time* へシークする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
Seek<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## 注意点
- シーク中は映像がバッファされる間、ストリームが一時停止する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

seek_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        # Triggered Seek Time の位置へシークする。
        Device.Seek()
```
