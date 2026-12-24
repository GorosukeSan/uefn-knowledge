# health_adjustment_result_entry
> 要約: 1つのプールに効いた分の結果です。[health_adjustment_result](../health_adjustment_result/README.md)の`Results`に、プールごとに入っています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
「シールドが削れた音」と「体力が減った音」を分けたいときに、`PoolTag`を見ます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/Simulation }

# シールドのプールに付けたタグ
shield_tag := class(health_pool_tag){}

# health_component の OnDamaged で受け取る。0 に軽減されたダメージは除く
OnDamaged(Result:health_adjustment_result):void =
    for:
        Part : Result.Results
        Part.HealthDelta > 0.0
        shield_tag[Part.PoolTag?]
    do:
        Print("シールドが削れた")
```

`Categories`には、送った側が付けた種類のタグに加えて、`damage_tag`か`healing_tag`が入っています。負の倍率などで向きが逆になったときも、実際に起きた方のタグが付きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slice of an adjustment as applied to one pool.
# Categories carries the entry's direction - damage_tag when the pool was damaged,
# healing_tag when it was healed - alongside the adjustment's tags.
health_adjustment_result_entry<native><public> := class<final><concrete>:
    var HealthDelta<native><public>:float = external {}

    var PoolTag<native><public>:?health_pool_tag = external {}

    var Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `HealthDelta` | `float` | このプールに効いた量。 |
| `PoolTag` | `?health_pool_tag` | プールのタグ。 |
| `Categories` | `[]tag` | 種類のタグと、ダメージか回復かのタグ。 |
