# 全部の床に同時に乗ると開く扉

> 要約: 「2人がそれぞれのプレートに乗ると扉が開く」のような協力ギミックを作りたいときのサンプルです。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

plate_changed_event<public> := class(scene_event){}

# 乗っている 1 人ぶん
plate_rider := struct:
    Player:player
    Character:fort_character
    Elimination:cancelable

# 床の上の検知用メッシュに付ける
pressure_plate_component<public> := class<final_super>(component):
    # 乗っているキャラクターの entity ごとに持つ
    var Riders:[entity]plate_rider = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions += array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}
            set Subscriptions += array{Mesh.EntityExitedEvent.Subscribe(OnExited)}
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions += array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        for (Rider : Riders):
            Rider.Elimination.Cancel()
        set Riders = map{}
        (super:)OnEndSimulation()

    IsPressed<public>()<decides><reads>:void =
        Riders.Length > 0

    OnEntered(Other:entity):void =
        if:
            not Riders[Other]
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Character := Player.GetFortCharacter[]
        then:
            Rider := plate_rider:
                Player := Player
                Character := Character
                Elimination := Character.EliminatedEvent().Subscribe(OnEliminated)
            if (set Riders[Other] = Rider) {}
            Notify()

    OnExited(Other:entity):void =
        if (Riders[Other]):
            Remove(Other)

    OnPlayerRemoved(Gone:player):void =
        for (Key->Rider : Riders, Rider.Player = Gone):
            Remove(Key)

    # 倒された人は、退出イベントを待たずに外す
    OnEliminated(Result:elimination_result):void =
        for (Key->Rider : Riders, Rider.Character = Result.EliminatedCharacter):
            Remove(Key)

    Remove(Gone:entity):void =
        if (Leaving := Riders[Gone]):
            Leaving.Elimination.Cancel()
        var Kept:[entity]plate_rider = map{}
        for (Key->Rider : Riders, Key <> Gone):
            if (set Kept[Key] = Rider) {}
        set Riders = Kept
        Notify()

    Notify():void =
        Entity.SendUp(plate_changed_event{})

# 扉の entity に付ける
plate_door_component<public> := class<final_super>(component):
    SetOpen<public>(Open:logic):void =
        Solid := if (Open?) then false else true
        for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid

# プレートと扉の親の entity に付ける
plate_gate_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (plate_changed_event[SceneEvent]):
            Check()
            return true
        false

    Check():void =
        var Plates:int = 0
        var Pressed:int = 0
        for (Child : Entity.GetEntities(), Plate := Child.GetComponent[pressure_plate_component]):
            set Plates += 1
            if (Plate.IsPressed[]):
                set Pressed += 1
        if (Plates > 0, Pressed = Plates):
            for (Child : Entity.GetEntities(), Door := Child.GetComponent[plate_door_component]):
                Door.SetOpen(true)
```

## 全体の流れ
1. 各プレートは、検知メッシュの入退場で「乗っている体」を`Riders`に覚えます。
2. 中身が変わったら、`plate_changed_event`を親へ送ります。
3. 親は子のプレートを数え直し、全部が押されていれば扉を開きます。

プレートは自分に誰がいるかだけを知り、「何枚そろえば開くか」は親だけが知っています。開く条件を変えても、乗り降りの処理には触れずに済みます。

## 解説
### 体を鍵にして、後で使う物を一緒に持つ
```verse
# 断片
plate_rider := struct:
    Player:player
    Character:fort_character
    Elimination:cancelable
```
`Riders`の鍵は、入ってきたキャラクターのentityです。退出のイベントで届くのもentityなので、出る瞬間にプレイヤーを取り出せなくても消せます。

一方、抜けた知らせは`player`で、倒された知らせは`fort_character`で届きます。どちらからも逆引きできるように、両方を値に持っています。

### そろわなければ、何もしないで終わる
```verse
# 断片
        if:
            not Riders[Other]
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Character := Player.GetFortCharacter[]
        then:
```
未登録で、プレイヤーの体で、キャラクターが取れる。どれが外れても扱いは同じ（何もしない）なので、1つの`if`にまとめています。`not Riders[Other]`を先頭に置くのは、登録済みなら後ろを調べずに済み、倒された知らせを二重に購読しないためです。

`Subscribe`は条件に入れず、`then:`の中で呼びます。`Subscribe`は`<transacts>`なので条件にも書けますが、条件は調べるだけにして、購読と記録は成立が決まった後に並べます。後ろの条件が外れたときに購読がどうなるかを、考えなくて済みます（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 出ていく道を3つ用意する
```verse
# 断片
    OnPlayerRemoved(Gone:player):void =
        for (Key->Rider : Riders, Rider.Player = Gone):
            Remove(Key)
```
退出イベント、プレイヤーの離脱、撃破の3つが、どれも`Remove`に集まります。漏れがあると、誰もいないのに押されたままになります。体は復帰のたびに替わるので、古い鍵は後から消すきっかけがありません。

`for`の中で呼ぶ`Remove`は`Riders`を作り直しますが、`for`が回しているのは開始時の中身なので、途中で作り直しても大丈夫です（[for](../../verse-language/for.md)）。

### mapから外すときは、残す物を入れ直す
```verse
# 断片
        var Kept:[entity]plate_rider = map{}
        for (Key->Rider : Riders, Key <> Gone):
            if (set Kept[Key] = Rider) {}
        set Riders = Kept
```
`for`の条件で残す組を選び、書き込みは本体で行います（[map](../../verse-language/map.md)）。

### 数えるときは、条件で絞らずに本体で分ける
```verse
# 断片
        for (Child : Entity.GetEntities(), Plate := Child.GetComponent[pressure_plate_component]):
            set Plates += 1
            if (Plate.IsPressed[]):
                set Pressed += 1
```
プレートでない子は条件で外します。押されているかまで条件に入れると、押されていないプレートが数から消えて、全体の枚数が分かりません。外れた要素にもすること（`Plates`に数える）があるので、押下の判定は本体の`if`です。

知らせのたびに全部を数え直すので、増減の記録がずれる心配もありません。

### 0枚のときは開かない
```verse
# 断片
        if (Plates > 0, Pressed = Plates):
```
プレートが1枚も見つからないと、`Pressed = Plates`は0と0で成り立ちます。置き方を間違えたときに扉が開いてしまわないように、`Plates > 0`を同じ条件に並べています。

### 押されているかは、失敗で返す
```verse
# 断片
    IsPressed<public>()<decides><reads>:void =
        Riders.Length > 0
```
呼ぶ側は`if (Plate.IsPressed[]):`と書くだけです。状態を読むだけなので`<reads>`を付けます。`<decides>`だけだと、`if`の条件から呼べません（[decides](../../verse-language/decides.md)）。

## 置き方
1. 親のentityに`plate_gate_component`を付けます。
2. 子にプレートのentityを作り、足元より少し高い位置まで覆う検知用のメッシュと`pressure_plate_component`を付けます。メッシュは重なり（Overlap）のコリジョンにして、`Visible`はオフにします。
3. 見た目の床は、別のentityとして置きます。
4. 子に扉のentityを作り、扉のメッシュと`plate_door_component`を付けます。

## 「こうしたい」のとき
### 離れたら閉じたい

```verse
# 断片
if (Plates > 0):
    Open := if (Pressed = Plates) then true else false
    for (Child : Entity.GetEntities(), Door := Child.GetComponent[plate_door_component]):
        Door.SetOpen(Open)
```

`Check`の最後の`if`を差し替えます。そろっているかをlogicにして、毎回扉に渡します。

### 全部でなく、何枚か押されればよい

```verse
# 断片
@editable
Required<public>:int = 2

IsEnough(Pressed:int)<decides><transacts>:void =
    Pressed >= Required
```

`Check`で`Pressed = Plates`の代わりに`IsEnough[Pressed]`を条件にします。

## 気をつけること
このサンプルは、一度開いたら開いたままです。離れたら閉じたい場合は、上の「離れたら閉じたい」を使ってください。

検知用のメッシュが当たり（Block）のままだと、乗ろうとした人が押し出されます。v44.10では、`Queryable = false`にするとイベントも止まります（[VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)）。

開始した時点で中にいる人には、入場イベントが来ないことがあります（同じページの9）。

乗ったまま倒されたときに退出イベントが来るかは、確かめていません。来ても来なくても外れるように、`EliminatedEvent`で消しています。

1人が2枚のプレートにまたがれる近さだと、1人で開いてしまいます。離して置いてください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコードと、「こうしたい」の断片（サンプルに組み込んで確認）。
- 未検証: UEFNでの動きと、倒されたとき・抜けたときのイベント。

## 関連
- [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [PlayerLeaveCleanup](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)
- [SwitchSequence](SwitchSequence.md)
