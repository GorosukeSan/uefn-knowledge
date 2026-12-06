# video_player_device.ReleaseControl

> 要約: ストリームの制御を強制的に握っているストリーミングデバイスがあれば、それを解放し、待機中で最も優先度の高いストリームを再生する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# If any streaming device has forced control of the stream, this will release it and play the highest priority stream in line.
ReleaseControl<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
