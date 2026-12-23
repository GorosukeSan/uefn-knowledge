# fort_character.CrouchedEvent

> 要約: `fort_character` のしゃがみ状態が変わったときに通知される。`fort_character` としゃがんでいるかを示す `logic` のタプルを送る `listenable`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Signaled when this `fort_character` changes crouch state.
# Sends `tuple` payload:
# - 0: the `fort_character` that changed crouch states.
# - 1: `true` if the character is crouching. `false` if the character is not crouching.
CrouchedEvent<public>():listenable(tuple(fort_character, logic))
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CrouchedEvent を 1 秒購読（入力なし、20m 上から落とす）` → `events=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# しゃがみ状態が変わったときに知らせるイベント。
crouchedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.CrouchedEvent().Subscribe(OnEvent)

    OnEvent(Result:tuple(fort_character, logic)):void =
        if (Result(1) = true):
            Print("しゃがんだ")
        else:
            Print("しゃがみをやめた")
```
