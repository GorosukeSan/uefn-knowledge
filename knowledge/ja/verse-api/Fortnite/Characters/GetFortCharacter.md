# Characters.GetFortCharacter

> 要約: `agent`が操作しているキャラクター（`fort_character`）を返す関数。体力・位置・移動・スタシスなど、体に対する処理の入口です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
`player`や`agent`は「誰か」、`fort_character`は「その人の体」です。イベントで届いた`agent`に対して、ダメージを与える、テレポートさせる、しゃがんでいるかを調べる、といったことをする前に呼びます。NPCも`agent`なので、同じ書き方で体を取れます。

覚えておくのは`player`や`agent`の方にして、体は使うたびに取り直すのがオススメです。

## 失敗する場合
キャラクターがいない`agent`では失敗します。よく出会うのは参加した直後で、`PlayerAddedEvent`のハンドラですぐに呼ぶと、まだ体が無いことがあります。リスポーンした直後も、使える状態になっていないことがあります。

逆に、倒れてから復帰するまでの間は、v44.10では失敗しませんでした。古い体がそのまま返ってくるので、動ける人だけを相手にしたい場合は、続けて`IsActive[]`も確かめます。

（v44.10）

| 状態 | `GetFortCharacter[]` | `IsActive[]` |
| --- | --- | --- |
| 動ける | 成功 | 成功 |
| 倒れてから復帰するまで（約3.5〜3.8秒） | 成功（古い体） | 失敗 |

失敗したときの扱いは、場面で決めます。範囲攻撃のように全員を調べる処理なら、`for`の条件に入れて飛ばすだけで十分です。開始地点への移動のように必ず届けたい処理なら、次の例のように待ちます。

## 使い方
参加した人のキャラクターが動けるようになるまで待って、このentityの場所へ移すcomponentです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

start_point_component<public> := class<final_super>(component):

    # キャラクターを待つ上限（秒）
    @editable
    MaxWaitSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{MoveToStart(Player)}

    MoveToStart(Player:player)<suspends>:void =
        Start := Entity.GetGlobalTransform()
        MaybeCharacter := WaitForCharacter(Player)
        Moved := logic:
            Character := MaybeCharacter?
            Character.TeleportTo[Start.Translation, Start.Rotation]
        if (not Moved?):
            Print("開始地点へ移せなかった")

    # 動けるキャラクターが出るまで待つ。時間切れならfalse
    WaitForCharacter(Player:player)<suspends>:?fort_character =
        Deadline := GetSimulationElapsedTime() + MaxWaitSeconds
        loop:
            if (Character := Player.GetFortCharacter[], Character.IsActive[]):
                return option{Character}
            if (GetSimulationElapsedTime() >= Deadline):
                return false
            Sleep(0.1)
```

待つ時間には上限を付けています。途中で抜けた人の体はもう現れないので、上限が無いと、いつまでも回り続けるためです。

## 動きと注意点
- リスポーンしても、返ってくる`fort_character`は同じ物です。`EliminatedEvent`などのサブスクライブは、登録し直さなくても続きます。
- 一方、`GetEntity[]`で取れるentityは、リスポーンのたびに別の物へ替わります。体に付けたcomponentや子entityは、付け直しが要ります（[プレイヤーのentity](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

## 宣言
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character
```

## 関連
- [fort_character](../fort_character/README.md)
- [fort_character.GetEntity](../fort_character/GetEntity.md)
- [テレポートと固定](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
