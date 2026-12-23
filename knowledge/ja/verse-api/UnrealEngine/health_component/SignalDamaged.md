# health_component.SignalDamaged

> 要約: OnDamaged を出す（protected。派生クラスから呼ぶ）。プールは変わらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Signals OnDamaged and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalDamaged<native><protected>(Result:health_adjustment_result)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `health_component の派生で SignalDamaged → OnDamaged の回数とプールの値` → `onDamaged=1 hp=100.000000`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signaldamaged_example := class(health_component):
    Notify(Result:health_adjustment_result)<transacts>:void =
        # OnDamaged の購読者に結果を通知する
        SignalDamaged(Result)
```
