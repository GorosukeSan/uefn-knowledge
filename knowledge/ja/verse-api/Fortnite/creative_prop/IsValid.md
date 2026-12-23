# creative_prop.IsValid

> 要約: このオブジェクトが破棄されていなければ成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if this object has not been disposed of either via `Dispose()` or through an external system.
IsValid<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 確認済み（v44.00 実機、IsValid と IsDisposed・ほかの getter が一致）: レベルに置いていない既定の `creative_prop{}` では `IsValid[]` は失敗、`IsDisposed[]` は成功し、`GetMass()` は 0.0、`GetDynamic()` は false、`GetLinearVelocity()` / `GetAngularVelocity()` はゼロ。`TeleportTo` は失敗し、ログに `(Rolling Back) TeleportTo error: The specified object has been disposed or is otherwise invalid.` が出る（実行時エラーにはならない）。`GetAnimationController[]` も失敗し、同様のエラーがログに出る
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このオブジェクトが破棄されていなければ成功する（`<decides>`）。
isvalid_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.IsValid[]):
            Print("IsValid が成功した")
        else:
            Print("IsValid が失敗した")
```
