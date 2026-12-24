# health_adjustment_tag
> 要約: 体力の増減を分類するタグの、元になる型です。`damage_tag`と`healing_tag`がこの仲間です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
[結果](../health_adjustment_result_entry/README.md)の`Categories`に入っていて、ダメージだったか回復だったかを見分けられます。

この型から派生することはできません（`<epic_internal>`）。「炎」や「毒」のような自分の分類は、[tag](../../Verse/tag/README.md)か、[damage_tag](../damage_tag/README.md)・[healing_tag](../healing_tag/README.md)から派生させて作ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base tag type categorizing health adjustments.
health_adjustment_tag<native><public> := class<epic_internal>(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
