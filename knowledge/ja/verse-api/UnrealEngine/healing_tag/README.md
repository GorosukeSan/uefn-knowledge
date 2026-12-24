# healing_tag

> 要約: 体力の変化のうち、「回復」だという印になるタグです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
ポーション、魔法、自然回復のように、回復の出どころを分けるときに派生クラスを作ります。「呪われている間はポーションが効かない」という効果は、ポーションのタグだけを0にする[health_adjustment_modifier](../health_adjustment_modifier/README.md)で作れます。

結果の`Categories`を`healing_tag[Category]`で調べると、ダメージと回復が混ざった記録から回復だけを集計できます。使い方は[damage_tag](../damage_tag/README.md)と同じです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Categorizes an adjustment or result entry as healing.
healing_tag<native><public> := class(health_adjustment_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
