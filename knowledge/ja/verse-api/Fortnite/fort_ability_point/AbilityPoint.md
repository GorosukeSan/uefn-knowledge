# fort_ability_point.AbilityPoint

> 要約: timeline が Time に達したときに 1 回呼ばれる。ability の終了時にまだ実行中であればキャンセルされる。`spawn` で始めた処理は実行し続ける。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- v44.00: `fort_template_ability の AbilityElements に point（0.3 秒）→ Use → 1 秒 → ActiveEffects と呼ばれた時刻（1/100 秒）` → `used=some active=1->0 log=[point@30] cancel=fail active=0 log=[point@30]`
