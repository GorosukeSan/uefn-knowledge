# health_component.IsAlive

> 要約: 生きている（体力が残っている）なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Succeeds while the component is alive; override to change the gate.
IsAlive<public>()<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プールなし / 0 のプールだけ / 0 と 10 のプールで IsAlive` → `noPools=dead onlyZeroPool=dead zero+10Pools=alive`
- 片側だけ確認（v44.00 実機）: `境界の入力: 0 のすぐ上（0.0001）、負（-5）、最大を超える（300/100）、最大が 0（10/0）のプール 1 つだけで IsAlive` → `pool 0.0001/100=alive | pool -5/100=dead | pool 300/100=alive | pool 10/0=alive`
- 片側だけ確認（v44.00 実機）: `往復と別の作り方: 10 のプールを足して外す。100 のプールに damage 500 を送って 0 にし、heal 10 で戻す（Current を直接 0 にしない）` → `pool 10 added=alive | after RemoveHealthPool=dead | killed by damage 500: dead hp=0.000000/100.000000 | then heal 10: alive hp=10.000000/100.000000`

## 注意点
- プールが 1 つも無いときも、0 のプールだけのときも死んでいる扱いになる。

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Health:health_component):void =
    if (Health.IsAlive[]):
        Print("alive")
    else:
        Print("dead")
```
