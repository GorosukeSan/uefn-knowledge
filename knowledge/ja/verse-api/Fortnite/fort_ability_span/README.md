# fort_ability_span

> 要約: Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
fort_ability_span<native><public> := class(fort_ability_timeline_element_span):
    # Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
    AbilitySpanStarted<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}

    # Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilitySpanStopped<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AbilitySpanStarted](AbilitySpanStarted.md) | Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spaw |
| [AbilitySpanStopped](AbilitySpanStopped.md) | Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled whe |

## 実機での挙動
- `AbilitySpanStarted` は `Use` の次のフレーム、`AbilitySpanStopped` は時間切れか `Cancel` の中で呼ばれる。止まるとき、続いている `AbilitySpanStarted` が先に取り消される（確認済み（v44.10 実機））。→ AbilityParticles
