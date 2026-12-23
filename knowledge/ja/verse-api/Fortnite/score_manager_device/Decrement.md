# score_manager_device.Decrement

> 要約: 次回のアクティベーションで付与されるスコア量を `1` 減らす。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Decrements the score quantity to be awarded by the next activation by `1`.
Decrement<public>(Agent:agent):void = external {}

# Decrements the score quantity to be awarded by the next activation by `1`.
Decrement<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetScoreAward → SetScoreAward(5) → Increment → Activate(P) → Decrement → Activate(P) → Reset(P) → Disable(P) → Activate(P) → Enable(P) → SetToAgentScore(P)（各段の GetCurrentScore）` → `award0=1 score0=0 | set5=5 inc=5 activate->score=5 | dec=5 activate->score=10 | reset->score=10 award=1 | disabled activate->score=10 | setToAgentScore->award=10`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

decrement_example := class(creative_device):
    @editable
    Device:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        # 次回に付与するスコア量を 1 減らす。
        Device.Decrement()
```
