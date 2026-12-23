# health_component.SignalDied

> 要約: OnDied を出す（protected。派生クラスから呼ぶ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Signals OnDied and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalDied<native><protected>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `体力 100 のまま SignalDied ×2 → OnDied の回数・IsAlive・entity が残るか` → `onDied=2 aliveAfter=yes entityInScene=yes`
- 片側だけ確認（v44.00 実機）: `別の観察: 3 回呼んだ OnDied の回数、プールの値（Current/Max）と数、entity が残るか（最初は IsAlive だけ見た）` → `3 signals: onDied=3 pool=100.000000/100.000000 pools=1 alive=alive entityInScene=yes`
- 片側だけ確認（v44.00 実機）: `別の状態: 本物の damage で死んだ後に SignalDied を呼んで OnDied の回数がどう増えるか。そのあと heal したとき` → `killed by damage: onDied=1 alive=dead hp=0.000000/100.000000 | then SignalDied: onDied=2 alive=dead | then heal 20: alive=alive hp=20.000000/100.000000 onDied=2`

## 注意点
- SignalDied は体力も entity も変えない。呼んだ回数だけ OnDied が出て、IsAlive は成功のまま。

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signaldied_example := class(health_component):
    Notify()<transacts>:void =
        SignalDied()
```
