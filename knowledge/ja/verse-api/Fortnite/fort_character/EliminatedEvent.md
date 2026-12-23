# fort_character.EliminatedEvent

> 要約: `fort_character` がマッチから倒されたときに通知される。`elimination_result` を送る `listenable`。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Signaled when this `fort_character` is eliminated from the match.
EliminatedEvent<public>():listenable(elimination_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、EliminatedEvent と IsActive）: `EliminatedEvent を購読して Damage(10000) → 0.5 秒後 / 6 秒後の IsActive` → `eliminated=self killer=some activeAfter=0 activeLater=1 sameChar=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 倒されたときに知らせるイベント。
eliminatedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.EliminatedEvent().Subscribe(OnEvent)

    OnEvent(Result:elimination_result):void =
        Print("倒された")
```
