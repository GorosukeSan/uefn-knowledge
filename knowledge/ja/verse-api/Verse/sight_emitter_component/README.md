# sight_emitter_component

> 要約: entityを「見られる側」にするcomponent。どの点が見えれば見つかったことにするかも決められる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[sight_detector_component](../sight_detector_component/README.md)に見つけてほしいentityに付けます。隠れる場面では、`PassiveEmissionEnabled`をfalseにすると、視界の中にいても見つからなくなります。透明化や、しゃがんで草に隠れる仕組みに使えます。

## 使い方
何も設定しなければ、entityの位置の1点だけで見えるかどうかを決めます。大きい物や、体の一部が物陰から出る相手では、`VisibilityPoints`に複数の点を入れてください。そのうちの1点でも見えれば見つかります。ただし、entityの位置自体が円すいの中に入っている必要はあります。

手に持った武器が見えたら持ち主が見つかる、という形にしたいときは、[GetRepresentedEntity](GetRepresentedEntity.md)を上書きします。

## 動きと注意点
v44.00では、`PassiveEmissionEnabled`をfalseにすると、見えている最中に取れていた値が取れなくなりました。

[GetSightData](GetSightData.md)は、渡した位置から見た値を返します。500 cmと5000 cmのどちらから聞いても`Clarity`は1.0でした。遠いほど見えにくくしたい場合は、距離を自分で計算してください。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be seen.
sight_emitter_component<native><public> := class<final_super>(component):
    # Points on the entity whose visibility determines the entity's visibility.
    # The entity is perceived while any of these points are visible and its transform is inside the detector's cone.
    # An empty array defaults to a single point at the attached entity's transform.
    var VisibilityPoints<public>:[]origin = external {}

    # Whether this emitter is currently perceivable by sight detectors. Set to false to suppress passive detection.
    var PassiveEmissionEnabled<public>:logic = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the entity this emitter attributes perceptions to.
    # Override for dynamic attribution, e.g. a held weapon attributing to its wielder.
    # Defaults to the entity this emitter is attached to.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    # Returns this emitter's current sight_data, evaluated from the given detector position.
    GetSightData<public>(DetectorPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:sight_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `VisibilityPoints` | `var VisibilityPoints<public>:[]origin = external {}` | 見えるかどうかを調べる点。空なら、entityの位置の1点を使う。 |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | 見つかる対象にするか。falseの間は見つからない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | 始まりに呼ばれる。 |
| [OnEndSimulation](OnEndSimulation.md) | 終わりに呼ばれる。 |
| [GetRepresentedEntity](GetRepresentedEntity.md) | 見つかったときに、どのentityのものとして扱うかを返す。上書きできる。 |
| [GetSightData](GetSightData.md) | 渡した位置から見た、いまの`sight_data`を返す。 |

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
