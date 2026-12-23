# fort_ability_span.AbilitySpanStarted

> 要約: Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
AbilitySpanStarted<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AbilityElements に span（0.2〜0.6 秒、Started の中で 10 秒待つ）→ Use → 1 秒 → 呼ばれた時刻` → `used=some active=1->0 log=[start@20,stop@60] cancel=fail active=0 log=[start@20,stop@60]`
