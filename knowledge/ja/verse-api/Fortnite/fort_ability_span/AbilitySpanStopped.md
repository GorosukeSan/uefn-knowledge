# fort_ability_span.AbilitySpanStopped

> 要約: timeline が EndTime に達したとき、または ability が先に終了したとき（EndTime が Inf の場合を含む）に呼ばれる。ability の終了時にまだ実行中であればキャンセルされる。`spawn` で始めた処理は実行し続ける。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilitySpanStopped<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- v44.00: `span（0.2〜5 秒）→ Use → 0.5 秒で Cancel(ability_ended) → Stopped が呼ばれるか` → `used=some active=1->1 log=[start@20,stop@-69028] cancel=ok active=0 log=[start@20,stop@-69028]`
