# touch_emitter_component

> 要約: entityを、触覚で「触られる側」にするcomponent。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[touch_detector_component](../touch_detector_component/README.md)に気付いてほしいentityに付けます。物が触れたことだけを知りたいときの部品です。

離れた場所から気付かせたいなら、触覚ではなく視覚の`sight_emitter_component`か、聴覚の`hearing_emitter_component`を選びます。視覚はメッシュが無くても使えますが、触覚は両方に衝突するメッシュが必要です。

## 使い方
付ける場所が大事です。衝突が起きると、当たったentityから親へ順にたどり、最初に見つかったemitterが使われます。親に1つ付ければ、子のメッシュを全部まとめられます。どこにも無ければ、イベントは来ません。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 付けた entity を「触られる側」にする
touchable_component<public> := class<final_super>(component):

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (not Entity.GetComponent[touch_emitter_component]):
            Emitter := touch_emitter_component{Entity := Entity}
            Entity.AddComponents(array{Emitter})
```
（型チェック済み・v44.10）

部品ではなく持ち主に触れたことにしたい場合は、派生クラスで[GetRepresentedEntity](GetRepresentedEntity.md)を上書きします。

## 動きと注意点
プレイヤーとNPCのキャラクターは、v44.00の時点では触覚で検出できません。キャラクターのentityに付けること自体はできますが、v43.12で動かしたときもイベントは来ませんでした。人が触れたことを知りたい場合は、トリガーの仕掛けや重なりの検索を使ってください。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
touch_emitter_component<public> := class<final_super>(component):
    # The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    OnRemovingFromScene<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetRepresentedEntity](GetRepresentedEntity.md) | 検知を、どのentityのものとして扱うかを返す。上書きできる。 |
| [OnRemovingFromScene](OnRemovingFromScene.md) | シーンから外れるときに呼ばれる。 |

## 関連
- [touch_detection_event](../touch_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
