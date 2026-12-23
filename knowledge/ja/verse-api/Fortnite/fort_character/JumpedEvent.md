# fort_character.JumpedEvent

> 要約: `fort_character` がジャンプしたときに通知される。その `fort_character` を送る `listenable`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`.
JumpedEvent<public>():listenable(fort_character)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `JumpedEvent / CrouchedEvent / SprintedEvent を Subscribe して 1 秒（入力なし。SetLinearVelocity で浮かせる）` → `jumpedWithoutInput=0 crouchEv=0 sprintEv=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ジャンプしたときに知らせるイベント。
jumpedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.JumpedEvent().Subscribe(OnEvent)

    OnEvent(Character:fort_character):void =
        Print("ジャンプした")
```
