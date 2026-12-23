# sentry_device.Pacify

> 要約: セントリーをなだめ状態にして、警戒（攻撃）状態に入らないようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
Pacify<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pacify_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}

    OnBegin<override>()<suspends>:void =
        # 警戒状態に入らないようなだめる。
        Device.Pacify()
```
