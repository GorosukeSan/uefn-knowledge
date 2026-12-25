# Playspaces（GetPlayspaceForEntity）

> 要約: Scene Graphのentityから、いま遊んでいる人の一覧やチームを持つ`fort_playspace`を取り出すモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Playspaces`

## 使いどころ
componentの中で「全員に対して何かしたい」「参加した人に気づきたい」「チームを調べたい」というときの入口が`GetPlayspaceForEntity[]`です。返ってきた`fort_playspace`から、`GetPlayers()`・`PlayerAddedEvent()`・`GetTeamCollection()`へ進みます。

`creative_device`の中や、デバイスの参照を持っている場所では、`GetPlayspace()`が使えます。こちらは失敗しないので、`if`は要りません。

## 失敗する場合
シーンに入っていないentityから呼ぶと失敗します。v44.00では、シーンに加えたentityとプレイヤーのキャラクターのentityは成功し、作っただけで`AddEntities`していないentityは失敗しました。

そのため、componentの中では自分の`Entity`から呼べば大丈夫です。実行中に作ったentityで使う場合は、シーンへ足した後に呼びます。

## 使い方
今いる人数をログに出し、参加と退出があるたびに数え直すcomponentです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

player_count_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayersChanged)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayersChanged)
            ShowCount()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayersChanged(Player:player):void =
        ShowCount()

    ShowCount():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Print("参加中: {Playspace.GetPlayers().Length}")
```

サブスクライブしてから`ShowCount()`を呼んでいるのは、`PlayerAddedEvent`は、サブスクライブする前から居た人の分が届かないためです。最初から居る人は`GetPlayers()`で拾い、後から来る人はイベントで拾います。この2つの間に`Sleep`などの待ちを挟むと、その間に入った人を取りこぼします。

ラウンドのある島では、`fort_playspace`を変数に入れてラウンドをまたいで使い続けず、ラウンドが始まるたびに取り直してください（[参加とラウンド](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

## 宣言
```verse
# Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
(InEntity:entity).GetPlayspaceForEntity<native><public>()<transacts><decides>:fort_playspace
```

## 関連
- [fort_playspace](../fort_playspace/README.md)
- [Game（GetFortRoundManager）](../Game/README.md)
