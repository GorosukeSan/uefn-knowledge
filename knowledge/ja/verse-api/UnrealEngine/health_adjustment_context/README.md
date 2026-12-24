# health_adjustment_context
> 要約: ダメージや回復が「誰によるものか」を入れて送るデータです。[damage_event](../damage_event/README.md)や[healing_event](../healing_event/README.md)の`Context`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
`health_component`自身は、この中身を見ません。使うのは、倒した人に点を付ける処理や、攻撃した側の強化を見る[modifier](../health_adjustment_modifier/README.md)です。入れなくてもダメージは通るので、後から「誰が倒したか分からない」とならないよう、最初から`Instigator`を入れておきます。

`Instigator`には、武器や弾ではなく攻撃した本人を入れるのがおすすめです。武器を入れた場合は、受ける側が持ち主をたどることになります。

`OnDamaged`に届くのは結果だけで、この`Context`は含まれません。誰に倒されたかを知りたいときは、イベントを送った側か、modifierの中で記録します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A context object passed through the adjustment pipeline in the scene_event
# to provide the instigator and participating entities.
health_adjustment_context<native><public> := class<concrete>:
    var Instigator<native><public>:?entity = external {}

    var Participants<native><public>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Instigator` | `?entity` | 起こしたentity。 |
| `Participants` | `[]entity` | ほかに関わったentity。v43.12までの名前は`Contributors`。 |
