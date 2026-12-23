# powerup_device.ClearForAll

> 要約: エージェントを指定せずにパワーアップ効果を取り除く。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the powerup effect without an agent reference.
# Requires *Apply To* set to *All Players*.
ClearForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- *Apply To*が*All Players*のときだけ使える。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearforall_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        # Apply To が All Players のときだけ使える。
        Device.ClearForAll()
```
