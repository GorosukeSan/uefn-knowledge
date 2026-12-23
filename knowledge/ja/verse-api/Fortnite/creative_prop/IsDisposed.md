# creative_prop.IsDisposed

> 要約: このオブジェクトが `Dispose()` や外部要因で破棄されていれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if this object has been disposed of either via `Dispose()` or through an external system.
IsDisposed<native><final><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 確認済み（v44.00 実機、IsValid と IsDisposed・ほかの getter が一致）: レベルに置いていない既定の `creative_prop{}` では `IsDisposed[]` が成功し `IsValid[]` は失敗する。`Dispose()` を呼んでも状態は同じで、エラーにならない
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このオブジェクトが `Dispose()` や外部要因で破棄されていれば成功する（`<decides>`）。
isdisposed_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.IsDisposed[]):
            Print("IsDisposed が成功した")
        else:
            Print("IsDisposed が失敗した")
```
