# fort_ability_span

> 要約: ability の timeline 上の一定の区間で、独自の Verse の処理を server 上で実行する。継承して AbilitySpanStarted と AbilitySpanStopped を override し、そのサブクラスを ability に追加する。fort_ability_span 自体は追加しないこと。単体では何もしない。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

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
| [AbilitySpanStarted](AbilitySpanStarted.md) | timeline が BeginTime に達したときに呼ばれる。span の停止時にまだ実行中であればキャンセルされる。`spawn` で始めた処理は実行し続ける。 |
| [AbilitySpanStopped](AbilitySpanStopped.md) | timeline が EndTime に達したとき、または ability が先に終了したとき（EndTime が Inf の場合を含む）に呼ばれる。ability の終了時にまだ実行中であればキャンセルされる。`spawn` で始めた処理は実行し続ける。 |

## 実機での挙動
- `AbilitySpanStarted` は `Use` の次のフレーム、`AbilitySpanStopped` は時間切れか `Cancel` の中で呼ばれる。止まるとき、続いている `AbilitySpanStarted` が先に取り消される（v44.10）。→ AbilityParticles
