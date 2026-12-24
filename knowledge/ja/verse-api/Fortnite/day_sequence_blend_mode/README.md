# day_sequence_blend_mode

> 要約: [day_sequence_device](../day_sequence_device/README.md)の効果を、範囲の境目でどうなじませるかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`BlendMode`に入れます。使われるのは、`IsVolumeEnabled`が`true`のときだけです。

| 値 | なじませ方 | 向いている場面 |
| --- | --- | --- |
| `Global` | いつも100%の強さで効かせる | 場所で強さを変えたくないとき |
| `Volume` | 境目からの距離で強さが変わる。幅は`BlendDistance` | 森の奥へ進むほど暗くなる |
| `Time` | 境目を越えると、決まった速さで変わる。秒数は`BlendTime` | 洞窟に入ったら2秒で暗くなる |

## 使い方
```verse
# 範囲に入ると、2秒かけて切り替わる
set Sky.IsVolumeEnabled = true
set Sky.BlendMode = day_sequence_blend_mode.Time
set Sky.BlendTime = 2.0
```

## 動きと注意点
- `Volume`では、境目で立ち止まると途中の明るさのままになります。`Time`なら、立ち止まっても最後まで変わります。
- `BlendTime`は`Volume`でも使われます。`BlendDistance`が使われるのは`Volume`だけです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.BlendMode` to define how the device blends its settings when `IsVolumeEnabled` is `true`.
day_sequence_blend_mode<public> := enum<open>:
    # Blend weight is always `1.0`.
    Global
    # Blend weight moves between `0.0` and `1.0` according to how far the blend target is from the volume boundary.
    Volume
    # Blend weight moves between `0.0` and `1.0` at a fixed rate after the blend target crosses the volume boundary.
    Time
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [day_sequence_device](../day_sequence_device/README.md)
- [day_night_cycle_mode](../day_night_cycle_mode/README.md)
