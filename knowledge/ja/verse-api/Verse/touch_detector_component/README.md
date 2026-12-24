# touch_detector_component

> 要約: entityに「触れたことを感じる」役を持たせるcomponent。メッシュの衝突をもとに、触れた・離れたを知らせる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
物と物が触れたことを、フィルター付きで受け取りたいときに使います。視覚や聴覚と同じ形のイベントで届くので、複数の感覚を1か所で扱うNPCや仕掛けに向いています。

プレイヤーが触れたかどうかを知りたいだけなら、これは選ばないでください。v44.00の時点では、プレイヤーとNPCのキャラクターは触覚で検出できません。

## 使い方
相手には[touch_emitter_component](../touch_emitter_component/README.md)、自分にはこのcomponentとメッシュを用意します。`Meshes`を空にしておくと、自分のentityの`mesh_component`が使われます。乗り物のようにメッシュが多い場合は、`Meshes`に並べます。

`Subscribe`に受け手のentityとフィルターを渡すと、フィルターを通ったイベントが受け手の`OnReceive`に届きます。購読する人がいない間は、何も調べません。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 同じ entity の touch_detector_component に購読して、触れた・離れたを受け取る
touch_listener_component<public> := class<final_super>(component):

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[touch_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, AnyTouch)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    # 全部受け取る。絞りたいときは、ここに条件を書く
    AnyTouch(Event:touch_detection_event)<decides><reads>:void = {}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            case (Touch.DetectionState):
                sense_detection_state.Active => Print("touched")
                sense_detection_state.Inactive => Print("released")
                _ => {}
        false
```
（型チェック済み・v44.10）

触れている間の接触点を見たいときは、イベントの`Detector`に[GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md)で聞きます。v43.12まではこのcomponentにあった関数です。

## 動きと注意点
v43.12では、detectorを付けた床にキャラクターを立たせても、壁に押し付けても、イベントは来ませんでした。v44.00で、箱をkeyframeで動かして通した場合も同じです。keyframeで動かした物は、衝突のイベントを出さないためです。動くギミックに使う前に、その動かし方で通知が来るかを確かめてください。

イベントは`SendDown`で届くので、受け手の子のentityにも伝わります。`OnReceive`でtrueを返すと、そこで止まります。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that perceives touch. Sources collision events from its Meshes. The detector defers subscribing to those mesh events until it has at least one subscriber, and tears the subscriptions down when the last subscriber cancels.
touch_detector_component<public> := class<final_super>(component):
    @editable
    # Mesh components whose collision events feed this detector. Multiple meshes suit entities like vehicles with many collision-participating meshes but one touch listener. Left empty, the detector uses a mesh_component on its own entity at simulation start.
    var<private> Meshes<public>:[]mesh_component = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown). Cancel the returned cancelable to unsubscribe. On the first subscriber the detector wires up its mesh collision listeners.
    Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}

    # Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired immediately to include the new meshes.
    AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}

    # Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers, the collision listeners are re-wired to drop the removed meshes.
    RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `Meshes` `@editable` | `var<private> Meshes<public>:[]mesh_component = external {}` | 衝突を見張るメッシュ。空なら、自分のentityの`mesh_component`を使う。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| [Subscribe](Subscribe.md) | 受け手とフィルターを登録する。戻り値を`Cancel()`すると止まる。 |
| [AddMeshComponents](AddMeshComponents.md) | 見張るメッシュを増やす。購読中ならすぐ反映される。 |
| [RemoveMeshComponents](RemoveMeshComponents.md) | 見張るメッシュを減らす。購読中ならすぐ反映される。 |
| [OnBeginSimulation](OnBeginSimulation.md) | 始まりに呼ばれる。 |
| [OnSimulate](OnSimulate.md) | 動いている間の処理。 |
| [OnEndSimulation](OnEndSimulation.md) | 終わりに呼ばれる。 |

## 関連
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_filter](../touch_filter/README.md)
- [touch_data](../touch_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
