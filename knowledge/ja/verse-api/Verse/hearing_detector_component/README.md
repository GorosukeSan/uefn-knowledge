# hearing_detector_component

> 要約: entityに「音を聞く」役を持たせるcomponent。聞こえた相手を、フィルターを通してイベントで知らせる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
足音や爆発に気付くNPCのように、音で反応させたいときに使います。聞かせる側には[hearing_emitter_component](../hearing_emitter_component/README.md)を付けます。

壁の向こうでも気付いてほしいなら聴覚、見えている間だけ反応させたいなら[sight_detector_component](../sight_detector_component/README.md)が向いています。聴覚は、メッシュの重なりだけで決まるためです。

## 使い方
メッシュのあるentityに付けます。そのメッシュの形が、そのまま聞こえる範囲になります。重なりだけのコリジョン設定で足ります。

`Subscribe`に、受け手のentityとフィルターを渡します。フィルターで音量を見れば、小さい音を無視できます。届いたイベントは、受け手の`OnReceive`で`hearing_detection_event[SceneEvent]`にキャストして読みます。

聞こえている間の値をもう一度見たいときは、イベントの`Detector`に[GetCurrentHearingData](../hearing_detector_handle/GetCurrentHearingData.md)で聞きます。v43.12まではこのcomponentにあった関数です。

## 動きと注意点
点と点では検出が起きません。聞く側と聞かせる側の、少なくとも片方にメッシュを付けてください。

digestの説明では、鳴り続ける音は、emitterの`PassiveEmissionEnabled`が`true`のときに見つかります。Verseから`true`にしておきます。v44.00で初期値の`false`のまま検出箱の中に置くと、`Subscribe`のイベントは届きませんでした。`Emit`で出した1回だけの音は、`false`のままでも届きました。

派生クラスで`OnSpatialChange`をオーバーライドすると、重なりの変化を直接受け取れます。v44.00では、重なっている間に`Active`が何度も呼ばれ、離れると`Inactive`が1回呼ばれました。最初の1回だけに反応したいときは、相手を覚えておきます。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can hear.
hearing_detector_component<native><public> := class<final_super>(component, spatial_sense_detector):
    # The emitter type this detector pairs with.
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    OnBeginSimulation<override>():void = external {}

    # Subscribes Receiver to hearing events.
    # When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}

    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `EmitterType` | `EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}` | 組になるemitterの型。この型と、その派生のemitterを聞く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnSimulate` | 動いている間の処理。 |
| `OnEndSimulation` | 終わりに呼ばれる。 |
| `OnBeginSimulation` | 始まりに呼ばれる。 |
| `Subscribe` | 受け手とフィルターを登録する。戻り値を`Cancel()`すると止まる。 |
| `OnSpatialChange` | 重なり始めと終わりに呼ばれる。派生クラスでオーバーライドする。 |

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
