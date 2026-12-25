# component.OnBeginSimulation

> 要約: `component`が動き始めるときに1回呼ばれます。サブスクライブ、初期の見た目、覚えておく値の準備など、すぐ終わる仕事を書く場所です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

`Sleep`や`Await`は使えません。待つ処理は、このすぐあとに始まる[OnSimulate](OnSimulate.md)に書きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 範囲のメッシュと同じ entity に付ける。今いる物の数を数える
area_occupancy_component<public> := class<final_super>(component):
    var Count<private>:int = 0
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Count = 0
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)
        else:
            Print("occupancy: no mesh on this entity")

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        set Count += 1

    OnExited(Other:entity):void =
        set Count -= 1
```

最初の行の`(super:)OnBeginSimulation()`は、継承元の準備を先に済ませるためのものです。自作の基底クラスや`basic_interactable_component`を継承したときに、書き忘れると親の側の準備が抜けます。

## 動きと注意点
ほかの`component`の準備が済んでいる、とは考えないでください。同じ段階の中でどの`component`が先に呼ばれるかは決まっていません。同じ`entity`の`component`を`GetComponent[]`で取って設定を読む程度にとどめ、相手が動いている前提の処理は`OnSimulate`の`Sleep(0.0)`のあとに回します。

実行中に作ったプレハブを、この中で動かすのも避けます。ルートの`component`から`SetGlobalTransform`で動かすと、子の`entity`が元の場所に残りました（v43.00）。

`entity`を別の親に移したときや、アイテムを`AddItem`でインベントリに入れたときは、もう一度呼ばれます（v44.10）。サブスクライブはサンプルのように`OnEndSimulation`で解除して、呼ばれた回数だけ増えないようにします。

## 宣言
```verse
# Called when the component begins simulating within the scene.
# * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
# * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
OnBeginSimulation<native><native_callable><protected>():void
```

## 関連
- [componentの寿命](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
- [呼ばれる順番の実測](../../../uefn/02_SceneGraphDesign/CallOrder.md)
