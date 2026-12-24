# sight_detector_component

> 要約: entityに「見る」役を持たせるcomponent。円すい形の視界に入った相手を、フィルターを通してイベントで知らせる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
見張りのNPCや監視カメラのように、視界に入って、間に遮る物が無いときだけ反応させたい場合に使います。見られる側には[sight_emitter_component](../sight_emitter_component/README.md)を付けます。

向きに関係なく近くにいれば気付く作りなら、[hearing_detector_component](../hearing_detector_component/README.md)の方が合います。視覚は、どちらの側にもメッシュが要りません。

## 使い方
視界の広さを`HalfAngle`（ラジアン）、届く距離を`Range`（cm）で決めます。**どちらも初期値が無いので、Verseで作るときは必ず渡します。** そのあと[Subscribe](Subscribe.md)で受け手とフィルターを登録します。全体のコードは[Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)のサンプルを見てください。

視界の端で「見つけた・見失った」が細かく入れ替わる場合は、`HysteresisAngle`と`HysteresisRange`に余裕を足します。見失う判定だけが広くなります。

## 動きと注意点
v44.00では、500 cm前方の箱で`Active`が届き、箱を真後ろへ動かすと`Inactive`が届きました。

見えている間のいまの値は、イベントの`Detector`に[GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md)で聞きます。v43.12まではこのcomponentにあった関数です。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can see.
# HalfAngle, Range, and NearClipRadius together define the sight cone, aligned along the entity's Forward axis.
sight_detector_component<native><public> := class<final_super>(component):
    @editable
    # Cone half-angle in radians. Clamped between `0.0` and `pi`.
    var HalfAngle<native><public>:float

    @editable
    # Cone length in centimeters.
    var Range<native><public>:float

    @editable
    # Additional radians beyond HalfAngle before an Active detection transitions to Inactive.
    var HysteresisAngle<native><public>:float = external {}

    @editable
    # Additional centimeters beyond Range before an Active detection transitions to Inactive.
    var HysteresisRange<native><public>:float = external {}

    @editable
    # Radius in centimeters around the sensor within which emitters are not perceived.
    var NearClipRadius<native><public>:float = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribes Receiver to sight events.
    # When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:sight_filter)<transacts>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `HalfAngle` `@editable` | `var HalfAngle<native><public>:float` | 視界の半分の角度（ラジアン）。0から`pi`までに収められる。 |
| `Range` `@editable` | `var Range<native><public>:float` | 視界の長さ（cm）。 |
| `HysteresisAngle` `@editable` | `var HysteresisAngle<native><public>:float = external {}` | 見失うまでに足す角度の余裕（ラジアン）。 |
| `HysteresisRange` `@editable` | `var HysteresisRange<native><public>:float = external {}` | 見失うまでに足す距離の余裕（cm）。 |
| `NearClipRadius` `@editable` | `var NearClipRadius<native><public>:float = external {}` | この距離（cm）より内側にいるemitterは見えない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | 始まりに呼ばれる。 |
| [OnSimulate](OnSimulate.md) | 動いている間の処理。 |
| [OnEndSimulation](OnEndSimulation.md) | 終わりに呼ばれる。 |
| [Subscribe](Subscribe.md) | 受け手とフィルターを登録する。戻り値を`Cancel()`すると止まる。 |

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
