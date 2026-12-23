# Assets.SpawnParticleSystem

> 要約: `particle_system` アセットを `Position` に生成し、再生を管理する `cancelable` を返す。`Rotation` と `StartDelay` は省略できる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Assets`

## 宣言
```verse
SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable

SpawnParticleSystem<native><public>(Asset:particle_system, Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:(/Verse.org/SpatialMath:)rotation = external {}, ?StartDelay:float = external {})<transacts>:cancelable
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `武器の MuzzleFlash（particle_system）をプレイヤーの前で 0.5 秒ごとに 20 回出して Cancel` → エラーなし。撮った 1 枚には写っておらず、見た目は未確認

## 例
```verse
using { /UnrealEngine.com/Assets }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

Burst(Effect:particle_system, Where:vector3)<transacts>:cancelable =
    # 返る cancelable で途中で止められる
    SpawnParticleSystem(Effect, Where, ?StartDelay := 0.5)
```
