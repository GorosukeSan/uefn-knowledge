# gameplay_camera_device

> 要約: プレイヤーの視点を切り替えるカメラデバイスに共通する型です。`AddTo`で付けて、`RemoveFrom`で元の視点に戻します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
廊下だけ固定視点にする、狙う間だけ一人称にする、といった切り替えを、エディタの設定だけで作れます。レベルに置くのは、写し方ごとの4種類です。

| 写し方 | デバイス |
| --- | --- |
| 決めた場所から写す | [gameplay_camera_fixed_point_device](../gameplay_camera_fixed_point_device/README.md) |
| 決めた角度のまま付いていく | [gameplay_camera_fixed_angle_device](../gameplay_camera_fixed_angle_device/README.md) |
| 周りを回せる | [gameplay_camera_orbit_device](../gameplay_camera_orbit_device/README.md) |
| 一人称 | [gameplay_camera_first_person_device](../gameplay_camera_first_person_device/README.md) |

画角や距離をプレイ中に変えたい場合は、Verseから変えられる[Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)が向いています。

## 使い方
ゾーンにいる間だけ、廊下を固定視点で見せる例です。4種類とも関数は同じなので、型を替えればほかの写し方でも使えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hallway_view_device := class(creative_device):

    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    @editable
    Camera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        Camera.RemoveFromAll()

    OnEntered(Agent:agent):void =
        Camera.AddTo(Agent)

    OnExited(Agent:agent):void =
        Camera.RemoveFrom(Agent)
```

`@editable`には、`gameplay_camera_device`ではなく4種類のどれかを書きます。種類の違うカメラを一つのコードで順に扱いたいときは、`[]gameplay_camera_device`の配列に並べます。

### カメラを重ねる
カメラはプレイヤーごとに積み重なり、いちばん上の物が写ります。外すと、その下のカメラに戻ります。v44.00で固定点の上にorbitを重ねると、orbitを外したときは固定点に、両方外したときは普段の視点に戻りました。普段のカメラを付けたまま、演出の間だけ別のカメラを重ねる使い方ができます。

### テレポートと一緒に使う
前のカメラを`RemoveFrom`、プレイヤーを移動、次のカメラを`AddTo`の順にします。先にカメラを付けると、元の位置から追いかけてくる様子が見えてしまいます。

## 動きと注意点
- `Disable`したデバイスで`AddTo`を呼んでも、視点は変わりません（v44.00）。
- 付けていない人に`RemoveFrom`を呼んでも、何も起きません（v44.00）。戻す処理は、付いているか調べずに呼んで大丈夫です。
- このデバイスのカメラは、Scene Graphの`camera_component`としては見つかりません（v44.00）。画角などをVerseから読んだり変えたりはできません。
- あとから参加した人にも付けたいときは、`PlayerAddedEvent()`でその人に`AddTo`します。
- 1台を複数の機能で共有すると、片方の`RemoveFrom`でもう片方の分まで外れます。誰の分かを数える仕組みを挟みます（[カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)の9）。
- Scene Graphのカメラと一緒に使うと、Scene Graphのほうが優先されました（v43.10）。デバイスに替えても写らないときは、残っているカメラが無いか確かめてみてください。

## 宣言
```verse
# Used to update the camera's current viewpoint and rotation based on current camera mode.
gameplay_camera_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the camera to the `Agent`'s camera stack and pushes it to be the active camera.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the camera to all `Agent`s camera stacks and pushes it to be the active camera.
    AddToAll<public>():void = external {}

    # Removes the camera from the `Agent`'s camera stack and pops from being the active camera replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the camera from all `Agent`s camera stacks and pops from being the active camera replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddTo` | 指定した人にカメラを付けて、その視点に切り替える。 |
| `AddToAll` | 全員にカメラを付ける。 |
| `RemoveFrom` | 指定した人からカメラを外し、下に積まれた視点に戻す。 |
| `RemoveFromAll` | 全員からカメラを外す。 |
| `Enable` | デバイスを使える状態にする。 |
| `Disable` | デバイスを使えない状態にする。`AddTo`が効かなくなる。 |

## 関連
- [カメラデバイスでの演出](../../../uefn/03_UI_Presentation/CameraDevices.md)
- [カメラの公開可否と選び方](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
- [エリアごとのカメラの切り替え（learn.gorosuke.net）](https://learn.gorosuke.net/device/show/camera/)
