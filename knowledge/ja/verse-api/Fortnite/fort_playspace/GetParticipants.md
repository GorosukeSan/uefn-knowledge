# fort_playspace.GetParticipants

> 要約: 現在の `fort_playspace` の体験に参加している全 `agent` を返す。参加者は人間の `player` の場合も、参加者数に登録されたAI制御のキャラクターの場合もある。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
GetParticipants<public>()<transacts>:[]agent
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、GetParticipants と GetPlayers の数と中身）: `GetParticipants と GetPlayers の数、1 人目のプレイヤーが participants にいるか` → `participants=1 players=1 firstIsParticipant=yes`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の体験に参加している全 `agent` を返す。
getparticipants_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Agents := Playspace.GetParticipants()
        Print("GetParticipants: {Agents.Length} 人")
```
