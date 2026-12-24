# component

> 要約: `entity`に付ける部品の基底クラスです。処理とデータはこれを継承したクラスに書き、`entity`に付けて動かします。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
「触れたら光る」「3秒ごとに回る」のような働きを、1つの部品として書くときに使います。部品にしておけば、置いた`entity`のどれにでも付けられ、組み合わせも自由に変えられます。

自作するときは、必ず`class<final_super>(component)`と書きます。`<final_super>`が無いと`entity`に付けられません。その自作クラスをさらに継承する側には、書かなくて大丈夫です。

同じ基底の仲間は、1つの`entity`に1つまでです。エディタでは2つ目を付けられず（v43.00）、コードで足しても2つ目は動きません（v44.00）。`light_component`から派生した明かりを2つ置きたければ、`entity`を2つに分けます（[同じ基底のcomponentは1つだけ](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。

## 使い方
重なった人を合図に、明かりを点滅させる警報の例です。サブスクライブ、待ちとループ、片付けを、それぞれの関数に分けています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# メッシュと明かりの付いた entity に付ける
alarm_component<public> := class<final_super>(component):
    @editable
    BlinkCount:int = 5

    @editable
    BlinkSeconds:float = 0.3

    AlarmRequested:event() = event(){}
    var Subscriptions:[]cancelable = array{}

    # すぐ終わる準備
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    # 待つ処理
    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[light_component]):
            Light.Disable()
            loop:
                AlarmRequested.Await()
                Blink(Light)

    # 片付け
    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        # 人の体のときだけ鳴らす
        if (Other.GetComponent[possessable_component].Agent?):
            AlarmRequested.Signal()

    Blink(Light:light_component)<suspends>:void =
        for (Index := 1..BlinkCount):
            Light.Enable()
            Sleep(BlinkSeconds)
            Light.Disable()
            Sleep(BlinkSeconds)
```

書く場所は、待つかどうかで決めます。すぐ終わる準備やサブスクライブは[OnBeginSimulation](OnBeginSimulation.md)、`Sleep`や`Await`を使う処理は[OnSimulate](OnSimulate.md)、サブスクライブの解除は[OnEndSimulation](OnEndSimulation.md)です。サブスクライブした関数の中では待てないので、`AlarmRequested.Signal()`で`OnSimulate`へ渡しています。

ほかの`component`からの知らせは、[OnReceive](OnReceive.md)で受け取れます。毎フレームの処理が物理の前後どちらかに決まっている場合は、`TickEvents.PrePhysics`か`TickEvents.PostPhysics`をサブスクライブします。渡される値は前回からの秒数です。

## 呼ばれる順番
1. `OnAddedToScene`: シーンに入ったとき
2. `OnBeginSimulation`: 動き始めるとき
3. `OnSimulate`: その直後に始まり、待ちながら動き続ける
4. `OnSimulate`の中断: 外されるとき、まずここが止まる
5. `OnEndSimulation`
6. `OnRemovingFromScene`: シーンから外れる直前

普段は`OnBeginSimulation`から`OnEndSimulation`までで足ります。`OnAddedToScene`と`OnRemovingFromScene`は、動き始める前に外される可能性がある物の後始末などに使います。

## 動きと注意点
`entity`を別の親へ移すと、終わりから始まりまでがもう一度呼ばれます（v44.10）。1度しか呼ばれない前提で書かず、始まりで作った物は終わりで片付ける形にします。

`RemoveFromEntity()`は、`entity`を残したまま、その部品だけを外します。戻せるのは元の`entity`だけで、戻すと`OnAddedToScene`から始まり直します。

`IsInScene[]`は`OnRemovingFromScene`の中まで、`IsSimulating[]`は`OnEndSimulation`の中まで成功します（v44.00）。片付けの途中で「もう外れたか」を見分ける用途には使えません。

`component`の`SendDown`は、その部品1つの`OnReceive`だけを呼びます。同じ`entity`の別の部品にも、子にも届きませんでした（v44.00）。`Entity.`を付け忘れると、エラーにならずにこちらが呼ばれます。同じ`entity`のほかの部品や子にも届けたいときは、[Entity.SendDown](../entity/SendDown.md)を使います。

## 宣言
```verse
# Base class for authoring logic and data in the SceneGraph. Using components you
# can author re-usable building blocks of logic and data which can then be added to
# entities in the scene.
# 
# Components are a very low level building block which can be used in many ways.
# For example:
# * Exposing engine level concepts like mesh or sound
# * Adding gameplay capabilities like damage or interaction
# * Storing an inventory for a character in the game
# 
# As components are generic there is no specific way that they must be used.
# It is up to the needs of your experience if you use one big game component
# or if you break up logic into many small components.
# 
# Classes deriving from component must also specify `<final_super>` to be added
# to entities. This ensures the class will always derive directly from `component`.
# Further subclassing of the initial derived component is allowed and does not require
# specifying `<final_super>` on the derived classes.
# 
# Only one instance of a component from each subclass group can be added to an entity
# at a time. For example, given this group of components, only one light_component can
# exist on a single entity. To create multiple lights you should use multiple entities.
# 
# light_component             := class<final_super>(component){}
# capsule_light_component     := class<final>(light_component){}
# directional_light_component := class<final>(light_component){}
# spot_light_component        := class<final>(light_component){}
# sphere_light_component      := class<final>(light_component){}
# rect_light_component        := class<final>(light_component){}
# 
# ==============================================================================
# Component Lifetime
# 
# Components move through a series of lifetime functions as they are added
# to entities, added to the scene, and begin running in the simulation. Components
# should override these methods to perform setup and run their simulation.
# 
# As a component shuts down it will then move through shutdown version of these
# functions, giving users the opportunity to clean up any retained state on the
# component before it is disposed
# .
# Lifetime Methods:
# OnAddedToScene
# OnBeginSimulation -> OnSimulate<suspends>
# OnEndSimulation
# OnRemovingFromScene
# ==============================================================================
component<native><public> := class<abstract><unique><castable><final_super_base>:
    @predicts_extern
    # The parent entity of this component.
    #   * Components must have a parent entity pointer provided when being constructed.
    #   * Components cannot be moved between parents.
    Entity<native><predicts><public>:entity

    # Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene.
    #   * Querying for components in the scene is valid after this phase completes.
    OnAddedToScene<native><native_callable><protected>():void

    # Called when the component begins simulating within the scene.
    #   * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
    #   * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
    OnBeginSimulation<native><native_callable><protected>():void

    # Called when the component begins simulating within the scene.
    #   * Use this to add asynchronous/suspends update logic for a component.
    #   * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
    #   * `OnSimulate` will be cancelled before `OnEndSimulation`
    OnSimulate<native_callable><protected>()<suspends>:void = external {}

    # Called when the component ends simulation within the scene.
    #   * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
    #   * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
    #   * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
    #   * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
    OnEndSimulation<native><native_callable><protected>():void

    # Called when the component is about to be removed from the scene.
    #   * Components are removed from a scene when the parent entity is removed from the scene.
    #   * `OnRemovingFromScene` is only called on components that have already had `OnAddedToScene` called.
    OnRemovingFromScene<native><native_callable><protected>():void

    # Removes the component from the entity.
    #   * Removed components are removed from the scene and can only be added back to the same entity.
    #   * Flows through `OnEndSimulation`-> `OnRemovingFromScene`.
    RemoveFromEntity<native><final><public>():void

    # Succeeds if the component is currently in the scene.
    #   * After `OnAddedToScene` is called this call succeeds.
    #   * After `OnRemovingFromScene` is called this call fails.
    IsInScene<native><final><public>()<decides><reads><predicts>:void

    # Succeeds if the component is currently simulating.
    #   * After `OnBeginSimulation` is called this call succeeds.
    #   * After `OnEndSimulation` is called this call fails.
    IsSimulating<native><final><public>()<decides><reads>:void

    # Set callbacks to `TickEvents.PrePhysics` and `TickEvents.PostPhysics` to receive per-frame updates before and after physics is updated on your object.
    var<private> TickEvents<protected>:tick_events = external {}

    # Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
    SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic

    @available {MinUploadedAtFNVersion := 4000}
    # Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
    OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Entity` | 付いている`entity`。作るときに必ず渡します |
| `TickEvents` | 毎フレーム、物理の前（`PrePhysics`）と後（`PostPhysics`）に届くイベント |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnAddedToScene` | シーンに入ったときに呼ばれます |
| [OnBeginSimulation](OnBeginSimulation.md) | 動き始めるときに呼ばれます。準備とサブスクライブを書きます |
| [OnSimulate](OnSimulate.md) | 続けて呼ばれる、待てる関数です。ループを書きます |
| [OnEndSimulation](OnEndSimulation.md) | 動き終わるときに呼ばれます。解除と片付けを書きます |
| `OnRemovingFromScene` | シーンから外れる直前に呼ばれます |
| [OnReceive](OnReceive.md) | 送られてきた`scene_event`を受け取ります |
| `SendDown` | この部品だけに`scene_event`を渡します |
| `RemoveFromEntity` | この部品を`entity`から外します |
| `IsInScene` | シーンにいれば成功します |
| `IsSimulating` | 動いている間は成功します |

## 関連
- [componentの寿命](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
- [呼ばれる順番の実測](../../../uefn/02_SceneGraphDesign/CallOrder.md)
