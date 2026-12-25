# 行き来できるワープゲート

> 要約: 2つの場所を、どちらから入っても相手側へ移れるゲートでつなぎたいときに使います。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# ゲート 1 つ分のイベントを受ける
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

    # 着いた直後のキャラクターの entity と、着いた先のゲート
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
        # 移れなかったときは条件全体が失敗し、着いた先の記録もロールバックされる
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}

    Leave(Body:entity, Gate:entity):void =
        if (Arrived[Body] = Gate):
            Forget(Body)

    # 倒れたり抜けたりして、もうシーンにいないキャラクターの分も一緒に消す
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
### どのゲートのイベントかはlistenerが持つ
```verse
gate_listener := class:
    Owner:teleport_gate_component
    Gate:entity
    Destination:entity
```
入退場イベントが渡すのは、入ってきたentityだけです。どのメッシュのイベントかは分からないので、ゲートごとに`gate_listener`を作り、そのメソッドをサブスクライブします。戻り値の`cancelable`は配列に集め、`OnEndSimulation`で解除します（[Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 往復は、時間ではなく「出たか」で止める
```verse
        if (Arrived[Body] = Gate):
            return
```
両方向につなぐと、着いた先のゲートにもすぐ「入った」ことになり、そのままでは行ったり来たりします。数秒の待ち時間でも防げますが、その間に出口を出て入り直した人の入場は無視され、中に立ったままでは次の入場イベントも来ません。一度出たことを合図にすれば、すぐ入り直しても移れます。

記録のキーはキャラクターのentityです。復帰すると別のentityになるので、出口で倒れたときの記録が、復帰したキャラクターを止めることはありません（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。

### 記録と移動を1つの条件に並べる
```verse
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}
```
記録を先に書くのは、移った時点でもう「着いたばかり」になっているようにするためです。そのうえで、移れなかったときは記録を残したくありません。

`TeleportTo`は`<decides><transacts>`なので、記録の`set`と同じ条件に並べられます。移動が失敗すると条件全体が失敗し、先に書いた`set`はロールバックされます。失敗した場合の後始末を`else`に書く必要がないわけです（[decides](../../verse-language/decides.md)）。本体ですることは無いので、`{}`にしています。

順番を入れ替えて、`TeleportTo`の後に記録すると、移った先の入場を先に処理された場合に送り返してしまいます。

### 出るときは、着いた先のゲートだけを見る
`Leave`は、出たゲートが記録と同じときだけ消します。出発側のメッシュから出たイベントが、行き先を記録した後に届いた場合、ゲートを比べずに消すと記録が無くなり、送り返しを止められません。

`Forget`は、ここで使えるmapにキーを消す書き方が無いので、残す分で作り直しています。条件の`Key.IsInScene[]`で、倒れたり抜けたりしたキャラクターの記録も一緒に消します（[map](../../verse-language/map.md)）。

## 置き方

1. 親にするentityを置き、`teleport_gate_component`を付けます。
2. 子のentityを2つ作り、それぞれにmesh_componentを付けます。メッシュアセットのコリジョンのプロファイルは、重なりを通すもの（OverlapAll）にします。標準のcubeは、`Collidable`をオフにしても、着いた人が箱の上へ押し出されます。
3. 子を行き来させたい2か所へ動かします。子の向きが、到着したときの向きになります。
4. 床に埋まる場合は`ArrivalHeight`を大きくします。

## 「こうしたい」のとき

### 一方通行にしたい

`Connect`を1回にすると、1つ目から2つ目へだけ移ります。

```verse
if (First := Gates[0], Second := Gates[1]):
    Connect(First, Second)
```

### 今の向きのまま出したい

出口の向きの代わりに、今の視点の回転を渡します。`TeleportTo`の向きは視点にも使われるためです。

```verse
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
for (Index -> Gate : Gates):
    if (Next := Gates[Index + 1]):
        Connect(Gate, Next)
    else if (First := Gates[0]):
        Connect(Gate, First)
```

## 気をつけること

- 到着点が当たり判定のある箱の中だと、着いた人はすぐ外へ押し出されます（[プレイヤーのテレポート・向き変更・スタシス](../04_Gameplay_Platform/TeleportAndStasis.md)の9）。`ArrivalHeight`でメッシュの外へ出すか、到着点用の子entityを別に置いてください。
- `TeleportTo`の向きは視点にも適用されます。
- `/Verse.org/SpatialMath`の型を渡す`TeleportTo`は、v44.00以降にアップロードするプロジェクトで使えます。
- 到着前の勢いは残ることがあります。気になる場合は、[プレイヤーのテレポート・向き変更・スタシス](../04_Gameplay_Platform/TeleportAndStasis.md)の2の短いスタシスを足してください。

## 関連
[プレイヤーのテレポート・向き変更・スタシス](../04_Gameplay_Platform/TeleportAndStasis.md) ／ [範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md) ／ [TeleportTo](../../verse-api/Fortnite/fort_character/TeleportTo.md)
