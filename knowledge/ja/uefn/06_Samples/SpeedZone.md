# 範囲に入っている間だけ速くする

> 要約: ダッシュ床やぬかるみのように、範囲の中にいる間だけ走る速さを変えたいときに使います。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# 元の速さと、戻す先
speed_record := struct:
    Locomotion:fort_locomotion_component
    RunSpeed:float

# 範囲のメッシュと同じ entity に付ける
speed_zone_component<public> := class<final_super>(component):
    # 走る速さに掛ける倍率
    @editable
    SpeedMultiplier:float = 1.5

    # キャラクターの entity ごとの記録。復帰すると別の entity になる
    var Records:[entity]speed_record = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        # 中に人がいるまま消えるときも、速さを戻す
        for (Body -> Record : Records, Body.IsInScene[]):
            Record.Locomotion.SetRunSpeed(Record.RunSpeed)
        set Records = map{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if:
            Locomotion := Other.GetComponent[fort_locomotion_component]
            not Records[Other]
        then:
            Record := speed_record{Locomotion := Locomotion, RunSpeed := Locomotion.RunSpeed}
            if (set Records[Other] = Record):
                Locomotion.SetRunSpeed(Record.RunSpeed * SpeedMultiplier)

    OnExited(Other:entity):void =
        if (Record := Records[Other]):
            Record.Locomotion.SetRunSpeed(Record.RunSpeed)
            Remove(Other)

    # 倒れたり抜けたりして、もうシーンにいないキャラクターの分も一緒に消す
    Remove(Body:entity):void =
        var Kept:[entity]speed_record = map{}
        for (Key -> Value : Records, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
        set Records = Kept
```

## 全体の流れ
1. 範囲のメッシュの入場と退出をサブスクライブします。
2. 入ったら、今の`RunSpeed`を記録してから倍率を掛けます。
3. 出たら記録の値に戻し、記録を消します。
4. componentが終わるときは、中に残っているキャラクターの速さも戻します。

速さを変える側が元の値を覚え、戻す所まで受け持ちます。戻すきっかけは退出イベントと`OnEndSimulation`の2つで、どちらも同じ記録を読みます。

## 解説
### 元の速さをstructで記録する
```verse
speed_record := struct:
    Locomotion:fort_locomotion_component
    RunSpeed:float
```
戻す値を固定（たとえば550）にすると、ほかの仕掛けで変えた速さが消えてしまいます。入った時点の値を覚えて、その値に戻します。

`RunSpeed`には入った時点の数値がコピーされるので、後から速さを変えても記録は変わりません。一方`Locomotion`はcomponentへの参照です。`struct`をコピーしても同じcomponentを指すので、mapから取り出した記録でそのキャラクターを操作できます（[struct](../../verse-language/struct.md)）。

### キーは人ではなくキャラクター
```verse
    var Records:[entity]speed_record = map{}
```
範囲の中で倒れて復帰すると、キャラクターは別のentityになり、速さも元に戻ります（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。人をキーにすると、退出イベントが来なかったときに前のキャラクターの記録が残り、次に入ったときに「もう覚えている」と飛ばされます。キャラクターをキーにすれば、復帰した後は新しい記録になります。

### 二重に掛けないことと、記録してから掛けること
```verse
        if:
            Locomotion := Other.GetComponent[fort_locomotion_component]
            not Records[Other]
        then:
```
入場イベントが同じキャラクターで2回来たとき、そのまま処理すると変えた後の値を「元の速さ」として上書きしてしまいます。`not Records[Other]`が、それを防ぐ条件です。

`set Records[Other] = Record`を`then`の中の`if`にしているのは、書けたときだけ速さを変えるためです。記録の無いまま速くなると、戻す手がかりがありません。

### mapの作り直しで、もういないキャラクターの記録も消す
```verse
        for (Key -> Value : Records, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
```
ここで使えるmapにはキーを消す書き方が無いので、残す分だけを新しいmapに入れます（[map](../../verse-language/map.md)）。範囲の中で倒れたとき、v44.10のセッションでは退出イベントが届きました。届かなかったキャラクターの記録も残らないように、「シーンにいる」も条件にしています。外れた要素には何もしないため、判定は`for`の条件に置き、mapへの書き込みだけを本体にします。処理の軽い比較を先に書いています。

### 終了時にも戻す
`OnEndSimulation`では、サブスクライブを解除してから、シーンに残っているキャラクターの速さを戻します。これが無いと、範囲のentityが消えた瞬間に中にいた人は、変わった速さのまま残ります。サブスクライブは自動では外れないので、`cancelable`を持っておいて解除します（[Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)）。

## 置き方

1. 範囲にするentityを置き、mesh_componentを付けます。メッシュアセットのコリジョンのプロファイルは、重なりを通すもの（OverlapAll）にします。標準のcubeは、`Collidable`をオフにしても人がぶつかって入れないので、範囲には使えません。
2. 同じentityに`speed_zone_component`を足します。
3. `SpeedMultiplier`を入れます。1より大きければ速く、小さければ遅くなります。

## 「こうしたい」のとき

### 遅くなる沼にしたい

`SpeedMultiplier`を0.5などにします。コードはそのままです。

### 後ろ向きの移動も変えたい

`RunSpeed`は前へ走るときの速さです。後ろ向きなどは`JogSpeed`側なので、同じように覚えて書き換えます。

```verse
Locomotion.SetJogSpeed(Locomotion.JogSpeed * SpeedMultiplier)
```

### デバイスの効果で速くしたい

movement_modulator_deviceを`@editable`で受けられる場所では、入ったときに`ApplyMovementSpeed`、出たときに`ClearMovementSpeed`でも作れます。`using { /Fortnite.com/Devices }`と、`@editable`の`Modulator:movement_modulator_device`を足して使います。

```verse
if (Agent := Other.GetComponent[possessable_component].Agent?):
    Boost := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 600.0}
    Modulator.ApplyMovementSpeed(Agent, Boost)
# 出たとき
if (Agent := Other.GetComponent[possessable_component].Agent?):
    Modulator.ClearMovementSpeed(Agent)
```

## 気をつけること

- ダッシュ（スプリント）の速さは`fort_sprint_component`の`SprintSpeed`で、このコードでは変わりません。
- 2つの範囲が重なると、後の範囲は変えた後の値を「元の速さ」として覚えます。範囲は重ねないでください。
- 範囲の中にスポーンした人には、入場イベントが来ません。重なりの設定と合わせて[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)を見てください。
- v44.10のセッションでは、プレイヤーのキャラクターにこのcomponentが付いていました。v43.12では付いていませんでした（[fort_locomotion_component](../../verse-api/Fortnite/fort_locomotion_component/README.md)）。

## 関連
[fort_locomotion_component](../../verse-api/Fortnite/fort_locomotion_component/README.md) ／ [範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md) ／ [踏んだら打ち上げるジャンプ台](JumpPad.md)
