# prop_manipulator_device

> 要約: 範囲内や登録したプロップを、まとめて隠す・出す、減った耐久力を戻す、採れる資源を空にする・戻す、といったことができるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
橋や岩山のような置いてあるプロップを、ゲームの途中で消したり戻したりするときに使います。Fortnite標準の建物や岩は、シーケンスの表示トラックで消してもセッションでは消えないため、このデバイスで切り替えます。

コードで1個ずつ作ったり動かしたりする物なら、`creative_prop`の`Hide`と`Show`で足ります。

## 使い方
レバーで隠し橋を10秒だけ出してみます。橋のプロップは、デバイスの「操作する追加の小道具」に登録しておきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hidden_bridge_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # 橋のプロップだけを登録したデバイス
    @editable
    BridgeProps:prop_manipulator_device = prop_manipulator_device{}

    @editable
    VisibleSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        BridgeProps.HideProps()
        loop:
            Lever.InteractedWithEvent.Await()
            BridgeProps.ShowProps()
            Sleep(VisibleSeconds)
            BridgeProps.HideProps()
```

対象を範囲（ゾーン）で指定すると、近くのほかのプロップまで一緒に消えます。消したい物だけを登録する方が安全です（[シーケンスと標準プレハブ](../../../uefn/03_UI_Presentation/SequencerSessionBehavior.md)の3）。

### 資源を採らせる
好きなプロップを素材の採れる物にするには、詳細パネルの「素材を上書きする」（*Override Resources*）をオンにします。採れる素材は、`ExhaustResources`で空に、`RestockResources`で補充できます。採集されると`HarvestingEvent`、採り尽くすと`ResourceDepletionEvent`が、採った人を渡して届きます。採り尽くした後は、デフォルトでは15秒で自動的に補充されます。補充のタイミングをコードで決めるときは、「素材ノード枯渇モード」（*Resource Node Depletion Mode*）を*Stay Empty*にします。「採り尽くしたら30秒後に復活」なら、`ResourceDepletionEvent`を待って、`Sleep`のあとに`RestockResources`を呼びます。

ラウンドの始めに元どおりにしたいときは、`RestoreHealth`で耐久力を戻します。耐久力の値は、詳細パネルの「小道具の耐久力調整」（*Modify Prop Health*）をオンにして、「小道具の耐久力」（*Prop Health*）で決めます。

## 動きと注意点
- イベントは、人が壊した・採ったときのためのものです。Verseから`ExhaustResources`などを呼んでも、`ResourceDepletionEvent`は届きませんでした（v44.00、範囲にプロップが無い状態）。コードで空にしたときの処理は、呼んだ所に続けて書きます。
- `DestroyedEvent`などが渡すのは壊した人だけで、どのプロップかは分かりません。区別したいなら、デバイスを分けます。

## 宣言
```verse
# Used to manipulate the properties of one or more props in a specified area (e.g. Visibility/Destructibility).
prop_manipulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when props affected by this device are damaged.
    # Sends the `agent` that damaged the prop.
    DamagedEvent<public>:listenable(agent) = external {}

    # Signaled when props affected by this device are destroyed.
    # Sends the `agent` that destroyed the prop.
    DestroyedEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are harvested.
    # Sends the `agent` that harvested resources from the prop.
    HarvestingEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are completely depleted of energy.
    # Sends the `agent` that depleted the prop's energy.
    ResourceDepletionEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows all props affected by this device.
    ShowProps<public>():void = external {}

    # Hides all props affected by this device.
    HideProps<public>():void = external {}

    # Empties the resources of all props affected by this device.
    ExhaustResources<public>():void = external {}

    # Restocks the resources of all props affected by this device.
    RestockResources<public>():void = external {}

    # Restores health of all props affected by this device.
    RestoreHealth<public>():void = external {}

    # Sets the *Override Resource* option to *Yes*.
    SetResourceOverridesActive<public>():void = external {}

    # Sets the *Override Resource* option to *No*.
    DisableResourceNodeOverrides<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DamagedEvent` | `listenable(agent)` | 対象のプロップがダメージを受けたときに届く。与えた人を渡す。 |
| `DestroyedEvent` | `listenable(agent)` | 対象のプロップが壊されたときに届く。壊した人を渡す。 |
| `HarvestingEvent` | `listenable(agent)` | 対象のプロップから資源が採られたときに届く。採った人を渡す。 |
| `ResourceDepletionEvent` | `listenable(agent)` | 対象のプロップの資源が採り尽くされたときに届く。採り尽くした人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `ShowProps` | 対象のプロップをすべて表示する。 |
| `HideProps` | 対象のプロップをすべて隠す。 |
| `ExhaustResources` | 対象のプロップから採れる資源を空にする。 |
| `RestockResources` | 対象のプロップの資源を補充する。 |
| `RestoreHealth` | 対象のプロップの耐久力を元に戻す。 |
| `SetResourceOverridesActive` | *Override Resource*を*Yes*にする。 |
| `DisableResourceNodeOverrides` | *Override Resource*を*No*にする。 |

## 関連
- [シーケンスと標準プレハブ](../../../uefn/03_UI_Presentation/SequencerSessionBehavior.md)
- [動く小道具の見せ方](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
