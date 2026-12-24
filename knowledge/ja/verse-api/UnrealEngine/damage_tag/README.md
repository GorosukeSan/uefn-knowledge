# damage_tag

> 要約: 体力の変化のうち、「ダメージ」だという印になるタグです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
派生クラスを作って、ダメージの種類を増やすのに使います。送る側が`Categories`に入れておくと、炎だけ半分にする、といった軽減を受ける側で書けます。

```verse
fire_tag := class(damage_tag){}

Entry := health_adjustment_entry:
    HealthDelta := 20.0
    Categories := array{fire_tag{}}
```

結果を読む側では、`damage_tag[Category]`とキャストすれば、種類によらずダメージを見分けられます。回復の印は[healing_tag](../healing_tag/README.md)です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Categorizes an adjustment or result entry as damage.
damage_tag<native><public> := class(health_adjustment_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [damage_event](../damage_event/README.md)
- [health_adjustment_entry](../health_adjustment_entry/README.md)
