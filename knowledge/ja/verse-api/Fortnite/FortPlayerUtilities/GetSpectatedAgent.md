# FortPlayerUtilities.GetSpectatedAgent

> 要約: 観戦者が観戦している `agent` を返す。観戦していない場合や `agent` を観戦していない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
(InAgent:agent).GetSpectatedAgent<native><public>()<decides><reads>:agent
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `agent` の値に対して `X.GetSpectatedAgent(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人だけで生きているとき: GetSpectatedAgent[]・GetSpectators()・GetPlayersSpectating()` → `spectated=fail spectators=0 playersSpectating=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 観戦者が見ている agent を返す。観戦していなければ失敗する。
getspectatedagent_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target := Agent.GetSpectatedAgent[]):
            Print("観戦中の相手が取れた")
        else:
            Print("観戦していない")
```
