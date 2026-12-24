# health_adjustment_result
> 要約: ダメージや回復が、実際にどれだけ効いたかの結果です。送った後の`Event.Result`と、`OnDamaged`・`OnHealed`で受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使い方
与えたダメージの合計は、`Results`を足して出します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }

# OnDamaged で届いた結果から、減った量の合計を出す
TotalDamage(Result:health_adjustment_result)<transacts>:float =
    var Total:float = 0.0
    for (Part : Result.Results):
        set Total += Part.HealthDelta
    Total
```

プールごとに分かれているので、シールドと体力の両方が減れば2件入ります。軽減の[modifier](../health_adjustment_modifier/README.md)を通った後の量です。

modifierで0にされたダメージも、量が0の結果として1件入ります。

入り切らなかった分は`Excess`に入ります。こちらは倍率を割り戻した、元の基準の量です。「余ったダメージが50以上なら派手に壊れる」といった演出に使えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The outcome of a processed health adjustment event.
health_adjustment_result<native><public> := class<final><concrete>:
    var Results<native><public>:[]health_adjustment_result_entry = external {}

    var Excess<native><public>:[]health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Results` | `[]health_adjustment_result_entry` | プールごとに効いた量（[health_adjustment_result_entry](../health_adjustment_result_entry/README.md)）。 |
| `Excess` | `[]health_adjustment_entry` | どのプールにも入らなかった分。 |
