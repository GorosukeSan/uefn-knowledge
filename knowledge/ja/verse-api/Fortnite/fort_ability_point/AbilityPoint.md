# fort_ability_point.AbilityPoint

> 要約: Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_template_ability の AbilityElements に point（0.3 秒）→ Use → 1 秒 → ActiveEffects と呼ばれた時刻（1/100 秒）` → `used=some active=1->0 log=[point@30] cancel=fail active=0 log=[point@30]`
