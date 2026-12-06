# fort_ability_point.AbilityPoint

> 要約: Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
（未検証）
