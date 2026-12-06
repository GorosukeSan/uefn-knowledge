# day_sequence_blend_mode

> 要約: `day_sequence_device.BlendMode` で、`IsVolumeEnabled` が `true` のときにデバイスの設定をどうブレンドするかを決める列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.BlendMode` to define how the device blends its settings when `IsVolumeEnabled` is `true`.
day_sequence_blend_mode<public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Global  # Blend weight is always `1.0`.
Volume  # Blend weight moves between `0.0` and `1.0` according to how far the blend target is from the volume boundary.
Time  # Blend weight moves between `0.0` and `1.0` at a fixed rate after the blend target crosses the volume boundary.
```
