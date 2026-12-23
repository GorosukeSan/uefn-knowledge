# color_block.SetDesiredSize

> 要約: 色ブロックの希望サイズを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに SetDesiredSize(-5,0)、画面上で SetDesiredSize(64,32)` → `offScreen(-5,0)=(X=-5.000000,Y=0.000000) onScreen(64,32)=(X=64.000000,Y=32.000000)`
- 片側だけ確認（v44.00 実機）: `別の作り方と別の状態: DefaultDesiredSize を負の値で初期化して GetDesiredSize。画面に足した後で負の値を SetDesiredSize` → `archetype DefaultDesiredSize(-3,-4)=(X=-3.000000,Y=-4.000000) | on screen SetDesiredSize(-5,-7)=(X=-5.000000,Y=-7.000000)`
- 片側だけ確認（v44.00 実機）: `別の入力（画面に足さない）: 0、非常に大きい値と負の値、-Inf と NaN を SetDesiredSize して読む（どこまで丸められずに通るか）` → `zero=(X=0.000000,Y=0.000000) | (-1e6, 1e9)=(X=-1000000.000000,Y=1000000000.000000) | (-Inf, NaN)=(X=-Inf,Y=NaN)`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: SizeToContent のスロットで 200×100 → 400×50

## 仕様（宣言）
- 実機: 画面に足していなくても設定でき、読み戻せる。画面上でも (64, 32) が読み戻せた。
- 実機: 範囲の検査は無い。負（-5, 0）・0・1e9・-Inf・NaN も、そのまま保存される。

## 注意点
- 負の値（-5, 0）もそのまま設定される。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:color_block):void =
    Block.SetDesiredSize(vector2{X := 200.0, Y := 40.0})
```
