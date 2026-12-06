# video_player_device.Seek

> 要約: *Triggered Seek Time* へシークする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
Seek<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- シーク中は映像がバッファされる間、ストリームが一時停止する。
