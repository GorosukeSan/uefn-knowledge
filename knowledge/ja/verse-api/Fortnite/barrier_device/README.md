# barrier_device

> 要約: プレイヤーの移動と銃弾を止める壁を作るデバイスです。特定の人だけを通すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
開始前の待機エリア、条件を満たすまで開かない門、許可された人だけの部屋に使います。消したり戻したりが`Disable`と`Enable`で済むので、扉の仕掛けの当たり判定役にも向いています。見た目の扉は小道具で別に置き、開くときに両方を切り替えます。

## 使い方
全員に開けるか、人を選んで通すかで、使う関数が変わります。

- 全員に開ける: `Disable()`で壁を消し、`Enable()`で戻します。
- 人を選んで通す: 壁は残したまま、`AddToIgnoreList(Agent)`でその人だけを素通りさせます。

次の例は、通行証のボタンを押した人だけを10秒間通します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

gate_pass_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    PassButton:button_device = button_device{}

    @editable
    PassSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{PassButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{LetThrough(Agent)}

    # 壁は残したまま、この人だけを通す
    LetThrough(Agent:agent)<suspends>:void =
        Gate.AddToIgnoreList(Agent)
        Sleep(PassSeconds)
        Gate.RemoveFromIgnoreList(Agent)
```

待つ処理を`spawn`しているのは、押した人ごとに別々の10秒を数えるためです。2人が続けて押しても、それぞれの時間で通れなくなります。

チームやクラスで通す相手が決まっているなら、コードを書かずに詳細パネルの無視するチーム・クラスで設定できます。途中で条件が変わる場合や、個人で分けたい場合だけ、無視リストを使いましょう。

## 動きと注意点
- 無視リストが効くのは移動だけです。リストに入れた人が撃った弾も、壁で止まります。
- リストから外しても、その人が無視するチームやクラスに入っていれば、通れるままです。通れなくならないときは、詳細パネルの設定を見てください。
- 押し直した人は、前の10秒が終わった時点でリストから外れます。延ばしたい場合は、最後に押した時刻を人ごとに持って、過ぎたときだけ外します。
- ラウンドをやり直すときは、`RemoveAllFromIgnoreList()`で全員を外してから始めると、前の通行許可が残りません。

## 宣言
```verse
# Creates an impenetrable zone that can block `agent` movement and weapon fire.
barrier_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets.
    AddToIgnoreList<public>(Agent:agent):void = external {}

    # Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or of an ignored class.
    RemoveFromIgnoreList<public>(Agent:agent):void = external {}

    # Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignored class.
    RemoveAllFromIgnoreList<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 壁を出す。 |
| `Disable` | 壁を消す。 |
| `AddToIgnoreList` | `Agent`だけを通れるようにする。弾には効かない。 |
| `RemoveFromIgnoreList` | `Agent`を通れる人から外す。 |
| `RemoveAllFromIgnoreList` | 通れるようにした人を全員外す。 |

## 関連
- [従来デバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
