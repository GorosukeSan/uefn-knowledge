# health_component.SignalHealed

> 要約: OnHealed を出す（protected。派生クラスから呼ぶ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Signals OnHealed and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalHealed<native><protected>(Result:health_adjustment_result)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `health_component の派生で SignalHealed → OnHealed の回数` → `onHealed=1`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signalhealed_example := class(health_component):
    Notify(Result:health_adjustment_result)<transacts>:void =
        SignalHealed(Result)
```
