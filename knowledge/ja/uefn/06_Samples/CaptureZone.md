# 範囲に居続けたチームが陣地を取る

> 要約: 陣取りを作りたいときに使います。範囲の中にいるのが1チームだけの間、進みがたまり、たまり切るとそのチームのものになります。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 範囲のメッシュと同じ entity に付ける
capture_zone_component<public> := class<final_super>(component):

    # 占領にかかる秒数
    @editable
    var CaptureSeconds<public>:float = 10.0

    TickSeconds:float = 0.25

    CapturedSignal:event(team) = event(team){}

    var Occupants:[]entity = array{}
    var OwnerTeam:?team = false
    var ChallengerTeam:?team = false
    var Progress:float = 0.0
    var Subscriptions:[]cancelable = array{}

    # 占領が決まったら知らせる
    CapturedEvent<public>():listenable(team) =
        CapturedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnSimulate<override>()<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
            set LastTime = Now

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Occupants = array{}
        set OwnerTeam = false
        set ChallengerTeam = false
        set Progress = 0.0
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, not Occupants.Find[Other]):
            set Occupants += array{Other}

    OnExited(Other:entity):void =
        set Occupants = for (Body : Occupants, Body <> Other):
            Body

    # 中にいるのが 1 チームだけのとき、そのチームを返す。復帰する前の古い体は数えない
    GetSoleTeam()<transacts><decides>:team =
        Collection := Entity.GetPlayspaceForEntity[].GetTeamCollection()
        var Teams:[]team = array{}
        for:
            Body : Occupants
            Agent := Body.GetComponent[possessable_component].Agent?
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Character.GetEntity[] = Body
            Team := Collection.GetTeam[Agent]
            not Teams.Find[Team]
        do:
            set Teams += array{Team}
        Teams.Length = 1
        Teams[0]

    Step(DeltaSeconds:float):void =
        # シーンから消えた体は、退出のイベントが無くても外す
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        if (Team := GetSoleTeam[]):
            Advance(Team, DeltaSeconds)

    Advance(Team:team, DeltaSeconds:float):void =
        if (OwnerTeam? = Team):
            set Progress = 0.0
        else:
            # 挑むチームが替わったら最初から
            if (not ChallengerTeam? = Team):
                set ChallengerTeam = option{Team}
                set Progress = 0.0
            set Progress += DeltaSeconds / CaptureSeconds
            if (Progress >= 1.0):
                set OwnerTeam = option{Team}
                set ChallengerTeam = false
                set Progress = 0.0
                CapturedSignal.Signal(Team)
```

## 全体の流れ
1. 範囲のメッシュの入退場で、中にいる体（キャラクターのentity）を`Occupants`に覚えます。
2. 0.25秒ごとに`Step`が動き、中にいるのが1チームだけかを`GetSoleTeam`で調べます。
3. 1チームだけなら`Advance`が進みを足し、`CaptureSeconds`ぶんたまったら`CapturedEvent`で知らせます。

入退場のイベントは「誰がいるか」を覚えるだけで、判定はすべて`Step`から始まります。イベントのたびに判定すると、入った瞬間・出た瞬間・倒された瞬間・時間がたった瞬間のそれぞれに同じ判定が要り、どれか1つを忘れるとずれてしまいます。

## 解説
### 失敗する関数で「1チームだけ」を表す
```verse
# 断片
    GetSoleTeam()<transacts><decides>:team =
```
答えは「このチーム」か「決まらない」の2つなので、`logic`とチームを別々に返さず、`<decides>`で失敗させています。呼ぶ側は`if (Team := GetSoleTeam[]):`と書くだけで、決まらなかったときのチームを間違って使うことがありません。

`<transacts>`も要ります。関数の中で`Teams`という変数を書き換えていて、しかも`if`の条件から呼ばれるためです。`<decides>`だけだと巻き戻せない関数（no_rollback）のままなので、`if`の条件に書いた所がV3512になります（[decides](../../verse-language/decides.md)）。

最後の2行は、`Teams.Length = 1`が条件、`Teams[0]`が戻り値です。0チームも2チームも、同じ1行で関数ごと失敗します。

### forの条件に、数える条件を並べる
```verse
# 断片
        for:
            Body : Occupants
            Agent := Body.GetComponent[possessable_component].Agent?
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Character.GetEntity[] = Body
            Team := Collection.GetTeam[Agent]
            not Teams.Find[Team]
        do:
            set Teams += array{Team}
```
`for:`の下は、上から順に試す条件です。どこかで失敗した体は飛ばされ、次の体に進みます。関数ごと失敗するわけではありません。`if`を6段重ねるのと同じ意味を、平らに書けます。

`not Teams.Find[Team]`は、まだ数えていないチームだけを通す条件です。`do:`で足した結果は次の回の条件から見えるので、同じチームの2人目はここで外れます。

書き換えを`do:`に置いているのにも理由があります。条件の中は失敗コンテキストで、失敗した回の`set`は巻き戻ります。条件は調べるだけ、書き換えは`do:`だけ、と分けておくと、どこまで残るのかを考えずに済みます（[for](../../verse-language/for.md)）。

条件に並べるか、`do:`の中で`if`にするかは、「外れた物に何かするか」で決めています。ここでは外れた体に用が無いので、条件に並べて`do:`ごと飛ばします。外れた体を光らせる、のような処理があるなら、`do:`の中で`if` / `else`に分けます。

### 持ち主の判定と、挑むチームの判定はまとめない
```verse
# 断片
        if (OwnerTeam? = Team):
            set Progress = 0.0
        else:
            # 挑むチームが替わったら最初から
            if (not ChallengerTeam? = Team):
```
`OwnerTeam?`は、まだ持ち主がいなければ失敗します。「持ち主がいない」と「持ち主が別のチーム」は、どちらも占領を進める場面なので、1つの条件にして同じ`else`へ流しています。

内側の`if`は外側とまとめられません。まとめると、挑むチームが替わったときの初期化と、毎回行う進みの加算が、同じ条件に縛られてしまいます。初期化は替わったときだけ、加算は毎回なので、`if`を分けて加算を外に置きます。

### 人ではなく、体で覚える
`Occupants`が`[]agent`ではなく`[]entity`なのは、復帰のためです。`agent`は倒されても同じ人のままですが、体のentityは復帰すると別の物に替わります。`agent`で覚えると、範囲の中で倒されて遠くで復帰した人が、まだ中にいることになってしまいます。

そこで`Character.GetEntity[] = Body`で「覚えた体が、その人の今の体か」を確かめています。`entity`は1つずつ区別されるので、`=`や`Find`でそのまま比べられます。

### 配列から外すときは、残す物で作り直す
```verse
# 断片
        set Occupants = for (Body : Occupants, Body <> Other):
            Body
```
`for`は、本体の値を集めた配列を返す式です。条件を「残す物」にすると、それがそのまま新しい配列になります。添字を探して`RemoveElement`する書き方と比べて、見つからない場合の分岐が要らず、同じ物が2つ入っていても全部外れます。

`Step`でも同じ形で、シーンから消えた体を外しています。退出のイベントが来なかったときの備えです。

### 待った秒数ではなく、たった秒数を足す
```verse
# 断片
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
```
`Sleep(0.25)`は、0.25秒が過ぎた後の更新で戻ります。ぴったり0.25秒ではないので、毎回`TickSeconds`を足すと、そのぶん占領が遅くなります。前に調べた時刻との差を足せば、間隔が揺れても`CaptureSeconds`どおりに終わり、`TickSeconds`を変えても速さは変わりません。

### loopをOnSimulateに置く
`loop`を`spawn`で始めず`OnSimulate`の中に書いているのは、componentが終わるときに一緒に止まるからです。`spawn`で始めた処理はcomponentとは別に動き続けるので、止める仕組みを自分で足すことになります。

一方、`Subscribe`は自動では外れません。戻り値の`cancelable`を`Subscriptions`に持っておき、`OnEndSimulation`で解除しています（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 外にはlistenableだけを見せる
```verse
# 断片
    CapturedSignal:event(team) = event(team){}
```
```verse
# 断片
    # 占領が決まったら知らせる
    CapturedEvent<public>():listenable(team) =
        CapturedSignal
```
`event`をそのまま公開すると、外のコードからも`Signal`でき、占領していないのに「占領した」と知らせられてしまいます。`listenable`は待つことと購読することしかできない型なので、公開するのはこちらだけにします。

旗の色や音は、このイベントを受ける側に置きます。見た目を変えても、占領の決まりには触らずに済みます。

### 決まりは「人数」ではなく「チームの数」
2チーム以上いる間は進みません。中にいる人数の差で進める作りもありますが、その場合は相手が残っていても人数の多い方が取れます。取り合いで止めたいならチームの数、押し合いにしたいなら人数、と先に決めておくと、`GetSoleTeam`を差し替えるだけで切り替えられます。

## 置き方
1. entityを作り、範囲にしたいメッシュ（当たりが重なり（Overlap）になるもの）を付けます。
2. 同じentityに`capture_zone_component`を付けます。
3. `CaptureSeconds`を決めます。
4. 占領されたときの演出は、別のcomponentから`CapturedEvent`を購読して作ります。

## 「こうしたい」のとき
### 離れたら進みを戻したい
```verse
# 断片: Step を差し替える。誰もいない・取り合い中は進みが少しずつ戻る
    Step(DeltaSeconds:float):void =
        # シーンから消えた体は、退出のイベントが無くても外す
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        if (Team := GetSoleTeam[]):
            Advance(Team, DeltaSeconds)
        else if (Progress > 0.0):
            set Progress = Max(0.0, Progress - DeltaSeconds / CaptureSeconds)
```
取る側がいない間、たまった時と同じ速さで戻ります。

### 持っている時間で勝敗を決めたい
```verse
# 断片: class に足し、OnSimulate の中で呼ぶ。占領している間の点数
    var HoldSeconds:[team]float = map{}

    CountHold(DeltaSeconds:float):void =
        if (Team := OwnerTeam?, set HoldSeconds[Team] = (HoldSeconds[Team] or 0.0) + DeltaSeconds) {}
```
`Step(Now - LastTime)`の次の行で`CountHold(Now - LastTime)`を呼ぶと、持ち主のチームに時間がたまります。

## 気をつけること
メッシュの当たりの設定しだいで、入退場が届かなかったり、人が中に入れなかったりします。詳しくは[範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)を見てください。

最初から範囲の中にいた人には、入場のイベントが来ません。スポーン地点は範囲の外に置いてください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
