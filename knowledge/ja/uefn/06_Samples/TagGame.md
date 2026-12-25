# 触れたら鬼が交代する鬼ごっこ

> 要約: 鬼が誰かに触れたら、触れられた人が次の鬼になる鬼ごっこを作りたいときに使います。鬼が抜けたときは、残った人から選び直します。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# シーンに 1 つ置く
tag_game_component<public> := class<final_super>(component):
    # 触れたとみなす距離（cm）
    @editable
    TouchDistance<public>:float = 150.0

    # 鬼が替わってから、次に捕まえられるようになるまでの秒数
    @editable
    GraceSeconds<public>:float = 3.0

    # 触れたかを調べる間隔（秒）
    @editable
    CheckSeconds<public>:float = 0.1

    var CurrentTagger<private>:?player = false
    TaggerChangedSignal<private>:event(player) = event(player){}

    # 鬼が替わったら、新しい鬼を知らせる。表示や音はここから作る
    TaggerChangedEvent<public>():listenable(player) =
        TaggerChangedSignal

    OnSimulate<override>()<suspends>:void =
        PlayTag()

    PlayTag<private>()<suspends>:void =
        loop:
            # 負の値だと待たずに回り続けるので、下限を 0 にする
            Sleep(Max(CheckSeconds, 0.0))
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                Players := Playspace.GetPlayers()
                if (Tagger := CurrentTagger?, Players.Find[Tagger]):
                    if (Caught := FindTouched[Tagger, Players]):
                        ChangeTagger(Caught)
                else if (Next := PickRandom[Players]):
                    # まだ鬼がいないか、鬼が抜けた
                    ChangeTagger(Next)

    # 鬼を替えて、逃げる時間を置く
    ChangeTagger<private>(Next:player)<suspends>:void =
        set CurrentTagger = option{Next}
        TaggerChangedSignal.Signal(Next)
        Print("鬼が替わった")
        Sleep(GraceSeconds)

    # 鬼のいちばん近くにいる人。届く距離に誰もいなければ失敗する
    FindTouched<private>(Tagger:player, Players:[]player)<transacts><decides>:player =
        TaggerSpot := GetSpot[Tagger]
        var Nearest:?player = false
        var NearestDistance:float = TouchDistance
        for:
            Player : Players
            Player <> Tagger
            Spot := GetSpot[Player]
            Gap := Distance(TaggerSpot, Spot)
            Gap <= NearestDistance
        do:
            set Nearest = option{Player}
            set NearestDistance = Gap
        Nearest?

    # 動けるキャラクターの位置。倒れている間は失敗する
    GetSpot<private>(Player:player)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[].GetGlobalTransform().Translation

    PickRandom<private>(Players:[]player)<transacts><decides>:player =
        Players[GetRandomInt(0, Players.Length - 1)]
```

## 全体の流れ
1. 一定の間隔で、今いる人の一覧を取ります。
2. 鬼がまだいないか、一覧にいなければ、ランダムに1人選んで鬼にします。
3. 鬼がいれば、`TouchDistance`より近くにいる人を探し、いちばん近い人を次の鬼にします。
4. 鬼が替わったら`TaggerChangedEvent`で知らせ、`GraceSeconds`だけ待ってから1に戻ります。

鬼を決める所は`ChangeTagger`の1か所だけです。最初の1人も、触れられた人も、抜けた鬼の代わりも、同じ関数を通ります。そのため、通知や待ち時間の入れ忘れがありません。

## 解説
### 「触れた」は距離で決める
```verse
            Gap := Distance(TaggerSpot, Spot)
            Gap <= NearestDistance
```
2人のキャラクターのentityの位置を比べて、近ければ触れたとみなします。鬼に当たり判定のメッシュを付ける方法もありますが、復帰するとキャラクターのentityが別の物になるので、そのたびに付け直しが要ります（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。距離なら、毎回今のキャラクターを取り直すだけです。

`NearestDistance`は`TouchDistance`から始まり、近い人が見つかるたびに縮みます。「届く距離か」と「今までで一番近いか」を、1つの比較で済ませています。2人が同時に届いていても、近い方の1人だけが鬼になります。

壁の向こうにいる人も、距離が近ければ触れたことになります。薄い壁のあるマップでは、`TouchDistance`を短めにしてください。

### 倒れている人は、位置を取る所で外す
```verse
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[].GetGlobalTransform().Translation
```
倒れている間も`GetFortCharacter[]`と`GetEntity[]`は成功して、古いキャラクターを返します。`IsActive[]`を挟まないと、倒れた場所に触れて鬼が替わってしまいます。

この関数は鬼にも逃げる人にも使います。逃げる人が倒れていれば`for`の条件が外れ、その人を飛ばすだけです。鬼が倒れていれば`TaggerSpot`の行で`FindTouched`ごと失敗して、誰も捕まりません。鬼は`player`で覚えているので、復帰した後も鬼のままです。

### 外側と内側のifは、まとめない
```verse
                if (Tagger := CurrentTagger?, Players.Find[Tagger]):
                    if (Caught := FindTouched[Tagger, Players]):
                        ChangeTagger(Caught)
                else if (Next := PickRandom[Players]):
```
外側は「鬼が今もいるか」、内側は「誰かに触れたか」です。3つを1つの条件に並べると、鬼が誰にも触れていないだけで`else if`に進み、毎回ランダムに鬼が替わります。外れた理由で次にすることが違うので、ネストします（[if](../../verse-language/if.md)）。

外側の2つは、どちらが外れても「鬼を選び直す」で同じなので、まとめています。始まった直後と、鬼が抜けた後が、同じ1行で片付きます。参加や退出の通知をサブスクライブしていないのも、一覧を毎回取り直しているからです。

### すぐ取り返されない間は、待つだけで作る
```verse
        Sleep(GraceSeconds)
```
触れた2人はまだ隣にいるので、何もしないと次の確認で鬼が戻ってしまいます。`ChangeTagger`の終わりで待つと、呼んだ`loop`もそこで止まり、その間は誰も捕まりません。「今は無敵か」というフラグを変数で持たないので、戻し忘れもありません。

この待ちの間に鬼が抜けた場合は、待ち終わった次の確認で選び直します。

### 知らせるだけにして、表示は外に任せる
```verse
    TaggerChangedEvent<public>():listenable(player) =
        TaggerChangedSignal
```
`event`をそのまま公開すると、外からも`Signal`できてしまいます。`listenable`として返せば、外でできるのは受け取ることだけです。表示や音を足すときも、このcomponentは直さずに済みます。

## 置き方
1. シーンにentityを1つ置き、`tag_game_component`を付けます。場所はどこでも大丈夫です。
2. `TouchDistance`、`GraceSeconds`、`CheckSeconds`を入れます。
3. 誰が鬼かは、このままではログに「鬼が替わった」と出るだけです。次の「鬼になった人に知らせたい」も足してください。

## 「こうしたい」のとき
### 鬼になった人に知らせたい
`using { /Fortnite.com/Devices }`を足して、同じentityにこのcomponentも付けます。`MessageDevice`にはHUDメッセージの仕掛けを入れます。

```verse
# tag_game_component と同じ entity に付ける
tagger_notice_component<public> := class<final_super>(component):
    @editable
    MessageDevice<public>:hud_message_device

    var Subscriptions<private>:[]cancelable = array{}

    TaggerText<localizes><private>:message = "あなたが鬼です"

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Game := Entity.GetComponent[tag_game_component]):
            set Subscriptions = array{Game.TaggerChangedEvent().Subscribe(OnTaggerChanged)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnTaggerChanged<private>(Tagger:player):void =
        MessageDevice.Show(Tagger, TaggerText, ?DisplayTime := 3.0)
```
ほかの人からも鬼が分かるようにする場合は、鬼の頭上に明かりを付ける形が使えます。キャラクターに付けた物は復帰で外れるので、付け直しまで入った[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)のサンプルを元にしてください。

### 時間が来たら、鬼だった人の負けにしたい
`OnSimulate`を差し替えて、残りを足します。

```verse
    @editable
    GameSeconds<public>:float = 120.0

    GameEndedSignal<private>:event(player) = event(player){}

    # 時間切れのときに鬼だった人を知らせる
    GameEndedEvent<public>():listenable(player) =
        GameEndedSignal

    OnSimulate<override>()<suspends>:void =
        PlayTimedTag()
        if (Loser := CurrentTagger?, Loser.IsActive[]):
            GameEndedSignal.Signal(Loser)

    # どちらかが先に終わったら、もう片方は止まる
    PlayTimedTag<private>()<suspends>:void =
        race:
            PlayTag()
            Sleep(GameSeconds)
```
`PlayTag`は自分では終わらないので、先に終わるのはいつも`Sleep`です。そのとき`PlayTag`は`race`に取り消されるので、逃げる時間を待っている途中でも止まります（[race](../../verse-language/race.md)）。鬼が抜けて、選び直す前に時間が来た場合は、`Loser.IsActive[]`が失敗して、誰の負けにもなりません。

### 直前の鬼だけを守りたい
元のコードは、交代した直後は誰も捕まりません。取り返しだけを防ぎ、ほかの人はすぐ捕まえられるようにする場合は、待つ代わりに「守る人」と「いつまで」を持ちます。

```verse
    var PreviousTagger<private>:?player = false
    var ProtectedUntil<private>:float = 0.0

    # Sleep と <suspends> を外した形に差し替える
    ChangeTagger<private>(Next:player):void =
        set PreviousTagger = CurrentTagger
        set ProtectedUntil = GetSimulationElapsedTime() + GraceSeconds
        set CurrentTagger = option{Next}
        TaggerChangedSignal.Signal(Next)
        Print("鬼が替わった")

    # FindTouched の Player <> Tagger の次に、not IsProtected[Player] を足す
    IsProtected<private>(Player:player)<transacts><decides>:void =
        PreviousTagger? = Player
        GetSimulationElapsedTime() < ProtectedUntil
```
人が固まっている所では、鬼が次々に替わります。落ち着いて逃げてほしいなら、元の形の方が向いています。

### ラウンドの間だけ動かしたい
`using { /Fortnite.com/Game }`を足して、`OnSimulate`を差し替えます。

```verse
    var Subscriptions<private>:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(PlayRound)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # ラウンドごとに、鬼を選ぶところから始める
    PlayRound<private>()<suspends>:void =
        set CurrentTagger = false
        PlayTag()
```
`SubscribeRoundStarted`に渡した関数は、ラウンドが終わると止められます。`loop`を抜ける条件を自分で書く必要はありません。

## 気をつけること
- 1人だけのときは、その人が鬼になって、誰も捕まえられないまま続きます。人数がそろってから始めるなら[人数がそろったらカウントダウンして開始する](CountdownStart.md)と組み合わせてください。
- 途中参加の人は、次の確認から逃げる側に入ります。
- `CheckSeconds`を長くすると、確認と確認の間にすれ違った人を取りこぼします。
- `GetPlayers()`には、観戦で入った人も含まれます。観戦中の人はキャラクターを持たないので、鬼に選ばれると誰も捕まりません。観戦のある島では、`Players`を遊んでいる人だけに絞ってください（[プレイヤーの参加と、ラウンドの開始・終了の処理](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)の11）。

## 関連
- [人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)
- [Distance](../../verse-api/Verse/SpatialMath/README.md)
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
