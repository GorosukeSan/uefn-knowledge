# bank_vault_device.GetActiveWeakpointHealth

> 要約: 今の弱点の体力を返す。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Get active weakpoint's health. If there is no active weakpoint, returns false.
GetActiveWeakpointHealth<override>()<transacts><decides>:float = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartSequence の前・1 秒後・2 秒後の GetActiveWeakpointHealth[]` → `beforeStart=none 1s=750.000000 2s=750.000000`
<!-- CHK:BEGIN -->

## 注意点
- StartSequence の 1 秒後も 2 秒後も体力は 750 のままで、減らなかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の弱点の体力を返す。無ければ失敗。
getactiveweakpointhealth_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Target.GetActiveWeakpointHealth[]):
            Print("GetActiveWeakpointHealth の結果: {Value}")
        else:
            Print("GetActiveWeakpointHealth が失敗した")
```
