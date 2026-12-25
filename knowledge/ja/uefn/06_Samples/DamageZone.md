# 中にいる間、ダメージを受け続ける床

> 要約: 溶岩や毒の沼のように、乗っている間だけ一定の間隔でダメージを受ける床を作りたいときに使います。メッシュを何枚並べても、1人が受けるのは1回ぶんです。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 床のメッシュ 1 枚ぶん。重なっている体を覚える
damage_surface := class:
    Mesh:mesh_component
    var Bodies:[]entity = array{}
    var Subscriptions:[]cancelable = array{}

    Start():void =
        set Subscriptions = array:
            Mesh.EntityEnteredEvent.Subscribe(OnEntered)
            Mesh.EntityExitedEvent.Subscribe(OnExited)

    Stop():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Bodies = array{}

    OnEntered(Other:entity):void =
        if (Other.GetComponent[possessable_component].Agent?, not Bodies.Find[Other]):
            set Bodies += array{Other}

    OnExited(Other:entity):void =
        set Bodies = for (Body : Bodies, Body <> Other):
            Body

    # シーンから消えた体は、退出のイベントが無くても外す
    DropMissing():void =
        set Bodies = for (Body : Bodies, Body.IsInScene[]):
            Body

# 床の entity に付ける。自分と子孫のメッシュを、まとめて 1 つの床として扱う
damage_zone_component<public> := class<final_super>(component):
    # 1 回に受けるダメージ
    @editable
    DamageAmount<public>:float = 10.0

    # ダメージの間隔（秒）
    @editable
    IntervalSeconds<public>:float = 1.0

    MinSeconds:float = 0.1

    var Surfaces:[]damage_surface = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Surfaces = for (Mesh : Entity.FindDescendantComponents(mesh_component)):
            damage_surface{Mesh := Mesh}
        for (Surface : Surfaces):
            Surface.Start()

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(Max(IntervalSeconds, MinSeconds))
            Step()

    OnEndSimulation<override>():void =
        for (Surface : Surfaces):
            Surface.Stop()
        set Surfaces = array{}
        (super:)OnEndSimulation()

    Step():void =
        for (Surface : Surfaces):
            Surface.DropMissing()
        # 先に全員を決めてから、ダメージを与える
        Targets := GetTargets()
        for (Character : Targets):
            Character.Damage(DamageAmount)

    # 床の上にいる人を、1 人 1 回ずつ集める
    GetTargets():[]fort_character =
        var Seen:[]entity = array{}
        for:
            Surface : Surfaces
            Body : Surface.Bodies
            not Seen.Find[Body]
            Character := GetActiveCharacter[Body]
        do:
            set Seen += array{Body}
            Character

    # 倒れている人と、復帰する前の古い体では失敗する
    GetActiveCharacter(Body:entity)<transacts><decides>:fort_character =
        Agent := Body.GetComponent[possessable_component].Agent?
        Character := player[Agent].GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Character
```

## 全体の流れ
1. 開始時に、自分と子孫のメッシュを集めて、1枚ごとに`damage_surface`を作ります。
2. `damage_surface`は入退場のイベントを受けて、そのメッシュに重なっている体（キャラクターのentity）を覚えます。
3. `IntervalSeconds`ごとに`Step`が動き、床の上にいる人を1人1回ずつ集めてダメージを与えます。

イベントは「どこに誰がいるか」を覚えるだけで、ダメージを与えるのは`Step`の1か所です。出た人は次の回の`GetTargets`に入らないので、止めるための処理は要りません。

デバイスの範囲で足りるなら、[damage_volume_device](../../verse-api/Fortnite/damage_volume_device/README.md)を置く方が早く済みます。こちらは、好きな形のメッシュを組み合わせたいときや、誰に与えるかをコードで決めたいときの形です。

## 解説
### 覚えるのはメッシュごと、数えるのは床で1回
```verse
damage_surface := class:
    Mesh:mesh_component
    var Bodies:[]entity = array{}
```
床を2枚並べると、境目に立った人は両方に重なります。1つの配列でまとめて覚えると、片方から出たイベントでその人が消えて、もう片方に乗っているのにダメージが止まってしまいます。かといってメッシュごとに`Damage`を呼ぶと、境目では2倍になります。

そのため、覚える所はメッシュごとに分けて、集める所で重なりを除いています。入退場のイベントが渡すのは相手のentityだけで、どのメッシュのイベントかは入っていません。`damage_surface`をメッシュごとに作って、そのメソッドをサブスクライブすることで区別しています。

### 重なりは、forの条件で飛ばす
```verse
        for:
            Surface : Surfaces
            Body : Surface.Bodies
            not Seen.Find[Body]
            Character := GetActiveCharacter[Body]
        do:
            set Seen += array{Body}
            Character
```
メッシュと体の二重のループを、1つの`for`に並べています。もう数えた体と、ダメージを与えられない体には何もしないので、どちらも条件に置いて`do:`ごと飛ばします。

`for`は、本体の最後の値を集めた配列を返します。条件で外れた物は配列に入らないため、返ってくるのはダメージを与える人だけです。本体の`if`で分けると、外れた物の分も1つ入ってしまいます（[for](../../verse-language/for.md)）。

### 先に全員を決めてから与える
```verse
        Targets := GetTargets()
        for (Character : Targets):
            Character.Damage(DamageAmount)
```
`for`の括弧の中は失敗コンテキストなので、エフェクト指定子の無い`GetTargets`を直接書くとV3512になります。結果を変数で受けてから回します。

`Damage`もエフェクト指定子が無く、条件には書けません。本体に置いて、選ぶ所と与える所を分けています。

### 倒れた人と古い体を、1つの関数で外す
```verse
        Agent := Body.GetComponent[possessable_component].Agent?
        Character := player[Agent].GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Character
```
倒れている間は`IsActive[]`が失敗します。復帰するとキャラクターは別のentityになり、倒れた体は数秒間シーンに残ります。その間に古い体の分で遠くの本人へダメージが届かないように、`GetEntity[] = Body`で「覚えた体が、今の体か」を確かめています（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。

`if`の条件や`for`の条件から呼べるように、`<transacts><decides>`を付けています。

### 抜けた人は、シーンにいるかで片付ける
```verse
        set Bodies = for (Body : Bodies, Body.IsInScene[]):
            Body
```
倒れた人や抜けた人の体は、シーンから消えます。退出のイベントが来なかった場合でも残らないように、毎回`Step`の最初で外しています。人ごとのmapを持たないので、`PlayerRemovedEvent`での片付けは要りません。

### 出入りを繰り返しても、増えない
間隔を測る`loop`は、床に1つだけです。入ってから最初のダメージまでは0秒から`IntervalSeconds`の間で、入り直しても床の間隔は変わりません。入った瞬間を1回目にしたい場合は、下の「踏んだ瞬間から受けさせたい」の形にします。

## 置き方
1. 空のentityを作り、`damage_zone_component`を付けます。
2. その子に、床の範囲になるメッシュのentityを並べます。コリジョンのプロファイルは、重なりを通すもの（OverlapAll）を使います。
3. 足元より少し高い所まで覆う大きさにします。
4. `DamageAmount`と`IntervalSeconds`を入れます。

子孫のメッシュは全部がダメージの範囲になります。見た目だけのメッシュは、このentityの下に入れないでください。

## 「こうしたい」のとき
### 踏んだ瞬間から受けさせたい
`OnSimulate`の`Sleep`を`Sleep(MinSeconds)`に変えて、`Step`を差し替えます。

```verse
# class に足す。体ごとの、次に受ける時刻
    var NextTimes:[entity]float = map{}

    Step():void =
        for (Surface : Surfaces):
            Surface.DropMissing()
        Now := GetSimulationElapsedTime()
        # まだ待っている体の分だけを残す
        var Waiting:[entity]float = map{}
        for (Body -> Time : NextTimes, Time > Now, Body.IsInScene[]):
            if (set Waiting[Body] = Time) {}
        set NextTimes = Waiting
        Targets := GetTargets()
        for (Character : Targets, Body := Character.GetEntity[], not NextTimes[Body]):
            if (set NextTimes[Body] = Now + IntervalSeconds) {}
            Character.Damage(DamageAmount)
```
待ち時間を体ごとに持つので、踏んだ人には次の確認ですぐに1回目が届きます。出てすぐ入り直しても、前の待ちが残っている間は受けません。復帰すると体が替わるので、待ちも新しくなります。

### 回復する床にしたい
```verse
# Step の Damage の行を差し替える
            Character.Heal(DamageAmount)
```

### ダウンしている人には与えたくない
```verse
# GetActiveCharacter の IsActive の次に足す
        not Character.IsDownButNotOut[]
```

## 気をつけること
- 島の設定がデフォルトのとき、復帰してから約5秒は、床の上にいても体力が減りませんでした（v44.10）。その間も`DamagedEvent`は量0で届きます。
- `Damage`は、シールドがあればシールドから減ります（[Damage](../../verse-api/Fortnite/damageable/README.md)）。量だけを渡す形なので、与えた人の情報は付きません。
- `Sleep`は指定した時間の後の更新で戻るため、間隔は`IntervalSeconds`より少し長くなります。
- 開始した時点で床の中にいる人には、入場イベントが来ません。スポーン地点は床の外に置いてください（[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)）。
- メッシュを集めるのは開始時の1回だけです。後から足したメッシュは範囲に入りません。

## 関連
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [範囲に入っている間だけ速くする](SpeedZone.md)
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
