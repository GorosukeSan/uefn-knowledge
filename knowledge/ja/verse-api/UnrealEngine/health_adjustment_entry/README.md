# health_adjustment_entry
> 要約: 体力を変える量と、その種類のタグを組にした物です。[damage_event](../damage_event/README.md)の`Entries`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
量は`HealthDelta`です。`damage_event`に入れた正の数はダメージ、`healing_event`に入れた正の数は回復になり、負の数にすると向きが逆になります。

「炎」「落下」のような種類を分けたいときは、`tag`の派生クラスを作って`Categories`に入れます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/Simulation/Tags }

fire_damage_tag := class(tag){}

MakeFireEntry(Amount:float):health_adjustment_entry =
    health_adjustment_entry:
        HealthDelta := Amount
        Categories := array{fire_damage_tag{}}
```

このタグは、プールの`CanProcessAdjustment`や軽減の[modifier](../health_adjustment_modifier/README.md)、届いた結果の3か所で読めます。どこで見る場合も、付けるのは送る側です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The health delta to apply plus categories describing the adjustment.
health_adjustment_entry<native><public> := class<final><concrete><reads>:
    HealthDelta<native><public>:float = external {}

    Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `HealthDelta` | `float` | 変える量。 |
| `Categories` | `[]tag` | 種類を表すタグ。 |
