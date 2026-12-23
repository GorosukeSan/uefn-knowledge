# disguise_device.IsEnabled

> 要約: 有効なら成功し、無効なら失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the object is enabled, fails if it is disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 確認済み（v44.00 実機、IsEnabled と Disable 中に ApplyDisguise が効かないことが一致）: `状態 → ApplyDisguise(P) → 状態・イベント → RemoveDisguise(P) → 状態・イベント → ApplyDisguise → RemoveAnyDisguise → 状態 → IsEnabled・Disable・Enable` → `start applied=0 any=0 | apply applied=1 any=1 ev=apply,applyAny | remove applied=0 any=0 ev=remove,removeAny | apply+removeAny applied=0 any=0 ev=apply,applyAny,remove,removeAny | enabled=1 disable=0 applyWhileDisabled applied=0 any=0 enable=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 有効なら成功し、無効なら失敗する（`<decides>`）。
isenabled_example := class(creative_device):
    @editable
    Target:disguise_device = disguise_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsEnabled[]):
            Print("IsEnabled が成功した")
        else:
            Print("IsEnabled が失敗した")
```
