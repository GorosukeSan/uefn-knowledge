# score_manager_device.GetScoreAward

> 要約: 次回のアクティベーションで付与されるスコアを返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the score to be awarded by the next activation.
GetScoreAward<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、読み返しと、Activate で増えたスコア）: `GetScoreAward → SetScoreAward(5) → Increment → Activate(P) → Decrement → Activate(P) → Reset(P) → Disable(P) → Activate(P) → Enable(P) → SetToAgentScore(P)（各段の GetCurrentScore）` → `award0=1 score0=0 | set5=5 inc=5 activate->score=5 | dec=5 activate->score=10 | reset->score=10 award=1 | disabled activate->score=10 | setToAgentScore->award=10`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getscoreaward_example := class(creative_device):
    @editable
    Device:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        Print("次回の付与量: {Device.GetScoreAward()}")
```
