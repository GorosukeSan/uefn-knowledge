# creative_device.Hide

> 要約: このデバイスをワールドで隠す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides this device in the world.
Hide<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- v44.00: `Hide → 0.2 秒 → Show` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスをワールドで隠す。
hide_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.Hide()
```
