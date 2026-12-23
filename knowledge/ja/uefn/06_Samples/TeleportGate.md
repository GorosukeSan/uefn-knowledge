# 行き来できるワープゲート

> 要約: 2つの場所を、どちらから入っても相手側へ移れるゲートでつなぎたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# ゲート 1 つ分の受け口
gate_listener := class:
    Owner:teleport_gate_component
    Gate:entity
    Destination:entity

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?):
            Owner.Send(Other, Agent, Gate, Destination)

    OnExited(Other:entity):void =
        Owner.Leave(Other, Gate)

# 親の entity に付ける。子の 2 つがゲートになる
teleport_gate_component<public> := class<final_super>(component):
    # 出口の位置から、どれだけ上に出すか（cm）
    @editable
    ArrivalHeight:float = 100.0

    # 着いた直後の体（キャラクターの entity）と、着いた先のゲート
    var Arrived:[entity]entity = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Gates := Entity.GetEntities()
        if (First := Gates[0], Second := Gates[1]):
            Connect(First, Second)
            Connect(Second, First)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Arrived = map{}
        (super:)OnEndSimulation()

    Connect(Gate:entity, Destination:entity):void =
        if (Mesh := Gate.GetComponent[mesh_component]):
            Listener := gate_listener{Owner := Self, Gate := Gate, Destination := Destination}
            set Subscriptions += array{Mesh.EntityEnteredEvent.Subscribe(Listener.OnEntered)}
            set Subscriptions += array{Mesh.EntityExitedEvent.Subscribe(Listener.OnExited)}

    Send(Body:entity, Agent:agent, Gate:entity, Destination:entity):void =
        # このゲートに着いたばかりの人は、送り返さない
        if (Arrived[Body] = Gate):
            return
        Goal := Destination.GetGlobalTransform()
        Position := Goal.Translation + vector3{Up := ArrivalHeight}
        # 移れなかったときは条件全体が失敗し、着いた先の記録も巻き戻る
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}

    Leave(Body:entity, Gate:entity):void =
        if (Arrived[Body] = Gate):
            Forget(Body)

    # 倒れたり抜けたりして、もうシーンにいない体の分も一緒に消す
    Forget(Body:entity):void =
        var Kept:[entity]entity = map{}
        for (Key -> Value : Arrived, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
        set Arrived = Kept
```

## 全体の流れ
1. 開始時に、子の2つのentityを「こちら」と「行き先」の組にして、両方向に`Connect`します。
2. 子のメッシュに人が入ると、`gate_listener`が`Send`を呼びます。
3. `Send`は、着いたばかりでなければ、行き先を記録して`TeleportTo`します。
4. 着いた先から出ると、`Leave`が記録を消します。

ゲート1つは「入る場所」と「行き先」を持つだけで、往復は同じ物を向きを逆にして2つ作っています。送り返しを止める記録は、2つのゲートで共有したいので本体に置きます。

## 解説
### どのゲートの出来事かはlistenerが持つ
```verse
# 断片
gate_listener := class:
    Owner:teleport_gate_component
    Gate:entity
    Destination:entity
```
入退場イベントが渡すのは、入ってきたentityだけです。どのメッシュのイベントかは分からないので、ゲートごとにobjectを作り、そのメソッドを購読します。戻り値の`cancelable`は配列に集め、`OnEndSimulation`で解除します（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 往復は、時間ではなく「出たか」で止める
```verse
# 断片
        if (Arrived[Body] = Gate):
            return
```
両方向につなぐと、着いた先のゲートにもすぐ「入った」ことになり、そのままでは行ったり来たりします。数秒の待ち時間でも防げますが、その間に出口を出て入り直した人の入場は無視され、中に立ったままでは次の入場イベントも来ません。一度出たことを合図にすれば、すぐ入り直しても移れます。

記録の鍵はキャラクターのentityです。復帰すると別のentityになるので、出口で倒れた人の記録が次の体を止めることはありません（[PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)）。

### 記録と移動を1つの条件に並べる
```verse
# 断片
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}
```
記録を先に書くのは、移った時点でもう「着いたばかり」になっているようにするためです。そのうえで、移れなかったときは記録を残したくありません。

`TeleportTo`は`<decides><transacts>`なので、記録の`set`と同じ条件に並べられます。移動が失敗すると条件全体が失敗し、先に書いた`set`は巻き戻ります。失敗した場合の後始末を`else`に書く必要がないわけです（[decides](../../verse-language/decides.md)）。本体ですることは無いので、`{}`にしています。

順番を入れ替えて、`TeleportTo`の後に記録すると、移った先の入場を先に処理された場合に送り返してしまいます。

### 出るときは、着いた先のゲートだけを見る
`Leave`は、出たゲートが記録と同じときだけ消します。出発側のメッシュから出た知らせが、行き先を記録した後に届いた場合、ゲートを比べずに消すと記録が無くなり、送り返しを止められません。

`Forget`は、ここで使えるmapにキーを消す書き方が無いので、残す分で作り直しています。条件の`Key.IsInScene[]`で、倒れたり抜けたりした体の記録も一緒に落とします（[map](../../verse-language/map.md)）。

## 置き方

1. 親にするentityを置き、`teleport_gate_component`を付けます。
2. 子のentityを2つ作り、それぞれにmesh_componentを付けます。コリジョンのプロファイルは、重なりを通すもの（Overlap）にします。
3. 子を行き来させたい2か所へ動かします。子の向きが、到着したときの向きになります。
4. 床に埋まる場合は`ArrivalHeight`を大きくします。

## 「こうしたい」のとき

### 一方通行にしたい

`Connect`を1回にすると、1つ目から2つ目へだけ移ります。

```verse
# 断片
if (First := Gates[0], Second := Gates[1]):
    Connect(First, Second)
```

### 今の向きのまま出したい

出口の向きの代わりに、今の視点の回転を渡します。`TeleportTo`の向きは視点にも使われるためです。

```verse
# 断片
if:
    Character := Agent.GetFortCharacter[]
    Current := Character.GetGlobalViewTransform().Rotation
    set Arrived[Body] = Destination
    Character.TeleportTo[Position, Current]
then {}
```

### ゲートを3つ以上にして順に回したい

子を順につなぎ、最後を最初につなぎます。

```verse
# 断片
for (Index -> Gate : Gates):
    if (Next := Gates[Index + 1]):
        Connect(Gate, Next)
    else if (First := Gates[0]):
        Connect(Gate, First)
```

## 気をつけること

- 到着点が当たりのある箱の中だと`TeleportTo`は失敗し、このコードでは何も起きません（[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md)の9）。重なりだけを取るメッシュの中へ移れるかは確認していません。移れないときは、`ArrivalHeight`でメッシュの外へ出すか、到着点用の子entityを別に置いてください。
- `TeleportTo`の向きは視点にも適用されます。
- `/Verse.org/SpatialMath`の型を渡す`TeleportTo`は、v44.00以降にアップロードするプロジェクトで使えます。
- 到着前の勢いは残ることがあります。気になる場合は、[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md)の2の短いスタシスを足してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md) ／ [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) ／ [TeleportTo](../../verse-api/Fortnite/fort_character/TeleportTo.md)
