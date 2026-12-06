# fort_ability_span

> 要約: Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
fort_ability_span<native><public> := class(fort_ability_timeline_element_span):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AbilitySpanStarted](AbilitySpanStarted.md) | Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spaw |
| [AbilitySpanStopped](AbilitySpanStopped.md) | Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled whe |

## 実機での挙動
（未検証）
