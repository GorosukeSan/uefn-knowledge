# chair_device.GetSeatedAgent

> 要約: チェアに座っている `agent` を `?agent` で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the `agent` currently occupying the chair.
GetSeatedAgent<public>():?agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チェアに座っている `agent` を `?agent` で返す。
getseatedagent_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.GetSeatedAgent()
        if (Found := Maybe?):
            Print("GetSeatedAgent: agent が取れた")
        else:
            Print("GetSeatedAgent: 該当なし")
```
