# Water: 水域・Water Zone・浮力の使い方とはまりどころ

> 要約: UE6で水を置いたのに「表示されない」「地形が削れない」「浮かべた物が入水しない」と困る人向けに、置き方と浮力の設定をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

WaterはUE6でもExperimentalです。用意されている水域は次のとおりです。

| 種類 | 形 | ランドスケープ |
|---|---|---|
| River | 中心線のスプライン | 削る |
| Lake | 閉じたスプライン | 削る |
| Ocean | 岸線のスプライン | 削る |
| Custom | 中心線と自前メッシュ | 削らない |

`AWaterZone`が、範囲内の水域をまとめて1つの水面メッシュで描きます。水深や流速のテクスチャも、ここからマテリアルとNiagaraに渡されます。島（`AWaterBodyIsland`）や、水を消すボリュームもあります。

| プラグイン | 中身 |
|---|---|
| Water | 本体（Experimental） |
| Buoyancy | 物理スレッドで計算する新しい浮力（Experimental） |
| WaterAdvanced | 浅水シミュとFFTの海（Niagara Fluidsを使う） |
| WaterExtras | サンプル。出荷向けではない |

WaterとBuoyancyは、Chaos ClothとMoverが依存しているので**最初から有効**でした。

## 水を置く

```python
import unreal

actors = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
lake = actors.spawn_actor_from_class(unreal.WaterBodyLake, unreal.Vector(0, 0, 0))
component = lake.get_water_body_component()
spline = lake.get_water_spline()   # 点の追加は SplineComponent の関数で
info = component.get_water_surface_info_at_location(unreal.Vector(0, 0, 0))
```

Pythonで湖を置いて、水面の情報を取る例です。スプラインの点の追加は、SplineComponentの関数で行います。

水域を置いたとき、Water Zoneが無ければ自動で作られます。ランドスケープがあれば、ブラシと編集レイヤー`Water`も足されます。エディタで置いても、Pythonでも同じです。

主な設定は、波を弱める深さ、形の拡張量（`ShapeDilation`）、当たりの高さずらし、ランドスケープを削るかどうかです。下に地形が無いときの固定水深もあり、既定は512です。Zoneの既定の広さは51200 cm四方です。

## 水が出ない・地形が削れないとき

**Water Zoneが無いと水は描かれません。** `MAP CHECK`に出るので、まずここを確認しましょう。

**編集レイヤーに入っていないランドスケープは削れません。** `Water`レイヤーを消すと、削りも一緒に消えます。地形の無いレベルではブラシが自動で作られず、ランドスケープが必要という警告が出ます。

また、**水は既定でレイトレーシングに含まれないため、反射に映りません**（`r.RayTracing.Geometry.Water` = 0）。

## 浮力

`BuoyancyComponent`にポントゥーン（浮き球）を置きます。浮力はおおよそ「沈んだ体積（cm³）× `BuoyancyCoefficient`（既定0.1）」で、重さ（kg × 980）を超えないと浮きません。

ハマりやすいのが当たりの設定です。**浮かべる物の当たりは`PhysicsActor`（PhysicsBody）にしてください。** `BlockAll`（WorldStatic）のままだと入水しません。

ポントゥーンは配置したインスタンスでは書き換えられないので、Blueprintの既定値で設定します。変更したあとは置き直してください。入水と出水は、コンポーネントのイベントで受け取れます。

Buoyancyプラグインの浮力は別の系統で、水の密度、抗力、揚力を設定します。同じ物に両方を重ねないようにしましょう（推測）。

## 中の仕組みと調整

水域は地形ブラシとして、ランドスケープに削りを入れます。水の描画は四分木で、GPU版（`r.Water.WaterMesh.GPUQuadTree`）は既定で無効です。

水面の問い合わせには`TryQueryWaterInfoClosestToWorldLocation`を使います。失敗を扱えるようになっていて、旧関数は5.7で非推奨です。UE6で大きな作り直しや、6.0の非推奨はありません。

調整用のCVarは`r.Water.Enabled`、`r.Water.FreezeWaves`、`r.Water.OverrideWavesTime`、`r.Water.EnableUnderwaterPostProcess`です。

ちなみに、Niagaraからの水深の問い合わせは、安全でないと説明されていて既定で無効です。専用のMCPツールセットはありません。VerseとScene Graphの水の部品も見当たりません（未確認）。

## 確認したこと
- エディタで確認: WaterとBuoyancyが最初から有効なこと、水を置いたときの挙動、浮力の挙動。
- エディタで確認: Water Zoneが無いと描かれないこと、編集レイヤーの無い地形が削れないこと、レイトレーシングに含まれないこと。
- ソースで確認: 上に挙げていない内容。

## 関連
- [Landscape](Landscape.md)
- [Niagara](Niagara.md)
- [Chaos](Chaos.md)
