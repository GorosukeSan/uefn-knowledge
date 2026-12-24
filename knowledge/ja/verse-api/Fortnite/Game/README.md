# Game（GetFortRoundManager）

> 要約: entityから、ラウンドの開始と終了を知らせてくれる`fort_round_manager`を取り出すモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
componentで「ラウンドが始まったら配る」「終わったら片付ける」という処理を書くときに使います。componentの`OnSimulate`はラウンドの合図ではないので、ラウンドに合わせたい処理は`GetFortRoundManager[]`で取った管理役に登録します。

`round_settings_device`を置いている島なら、デバイスのイベントでも同じことができます。デバイスを置かずにコードだけで済ませたい場合に、こちらを選びます。

## 失敗する場合
シーンに入っていないentityから呼ぶと失敗します。v44.00では、`GetSimulationEntity[]`で取ったentityからは成功し、作っただけのentityからは失敗しました。componentの中では、自分の`Entity`から直接呼べます。`creative_device`はentityではないので、先に`GetSimulationEntity[]`で一番上のentityを取り、そこから呼びます。

```verse
# creative_deviceの中で書く場合
if (Manager := GetSimulationEntity[].GetFortRoundManager[]):
    Print("ラウンド {Manager.RoundNumber}")
```

## 使い方
ラウンドが始まるたびに番号を表示し、経った秒数を数えるcomponentです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

round_clock_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array:
                Manager.SubscribeRoundStarted(OnRoundStarted)
                Manager.SubscribeRoundEnded(OnRoundEnded)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnRoundStarted()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            Print("ラウンド開始: {Manager.RoundNumber}")
        var ElapsedSeconds:int = 0
        # ラウンドが終わると、このloopも止まる
        loop:
            Sleep(1.0)
            set ElapsedSeconds += 1
            Print("経過: {ElapsedSeconds}")

    OnRoundEnded():void =
        Print("ラウンド終了")
```

`SubscribeRoundStarted`は、すでにラウンドが始まっている場合は、登録した時点ですぐに呼ばれます。登録が少し遅れても最初のラウンドを逃さないので、「もう始まっているか」を自分で調べる必要はありません。

渡す関数は`<suspends>`なので、中で待てます。ラウンドが終わると、まだ動いている分は止まります。上の例の`loop`が次のラウンドまで残らないのは、このためです。

`RoundNumber`は最初のラウンドの前が0で、開始のたびに1増えます。`SubscribeRoundStarted`の関数が呼ばれた時点では、もう新しい番号になっています。

## 宣言
```verse
# Returns the round manager from the simulation entity.
(InEntity:entity).GetFortRoundManager<public>()<transacts><decides>:fort_round_manager = external {}
```

## 関連
- [fort_round_manager](../fort_round_manager/README.md)
- [Playspaces（GetPlayspaceForEntity）](../Playspaces/README.md)
- [参加とラウンド](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
