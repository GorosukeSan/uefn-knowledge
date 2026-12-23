# player_checkpoint_device.GetRegisteredAgents

> 要約: このチェックポイントに現在登録されている`agent`を配列で返す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently registered to this checkpoint.
GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- v44.00: `IsRegistered・GetRegisteredAgents → Register(P) → 同じもの → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- v44.00: `Disable 中に Register → IsRegistered → Enable → Register × 2 → GetRegisteredAgents。イベントの累計` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`
- v44.00: 同じ人を 2 回 Register すると、同じ agent が重複して返る。人数を数えるときは重複を除く。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getregisteredagents_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}

    OnBegin<override>()<suspends>:void =
        Registered := Device.GetRegisteredAgents()
        Print("登録済み: {Registered.Length} 人")
```
