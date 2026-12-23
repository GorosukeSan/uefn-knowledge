# creative_prop.Dispose

> 要約: `creative_prop` を破棄し、島から取り除く。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the `creative_prop` and remove it from the island.
Dispose<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsValid と IsDisposed の両方）: `IsValid・IsDisposed → Dispose → 0.1 秒後に IsValid・IsDisposed` → `before valid=1 disposed=0 | after valid=0 disposed=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` を破棄し、島から取り除く。
dispose_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.Dispose()
```
