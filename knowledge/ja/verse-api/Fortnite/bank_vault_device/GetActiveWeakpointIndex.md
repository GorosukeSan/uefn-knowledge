# bank_vault_device.GetActiveWeakpointIndex

> 要約: 今の弱点の番号（0 から）を返す。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
GetActiveWeakpointIndex<override>()<transacts><decides>:int = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartSequence の前後で GetActiveWeakpointIndex[]` → `beforeStart=none afterStart=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の弱点の番号（0 から）を返す。無ければ失敗。
getactiveweakpointindex_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Target.GetActiveWeakpointIndex[]):
            Print("GetActiveWeakpointIndex の結果: {Value}")
        else:
            Print("GetActiveWeakpointIndex が失敗した")
```
