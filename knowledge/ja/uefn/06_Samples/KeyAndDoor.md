# 鍵を取った人だけが開けられるドア

> 要約: 鍵を調べた人だけがドアを開けられて、ドアは少したつと閉まる、という仕掛けを作りたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

# 鍵とドアの共通の親 entity に 1 つ。誰が鍵を持っているかを覚える
keyring_component<public> := class<final_super>(component):
    var Holders<private>:[agent]logic = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Holders = map{}
        (super:)OnEndSimulation()

    Give<public>(Agent:agent):void =
        if (set Holders[Agent] = true) {}

    HasKey<public>(Agent:agent)<decides><reads>:void =
        Holders[Agent]?

    Forget<private>(Leaving:player):void =
        var Rest:[agent]logic = map{}
        for (Agent -> Has : Holders, Agent <> Leaving):
            if (set Rest[Agent] = Has) {}
        set Holders = Rest

# 鍵の entity に付ける
key_component<public> := class<final_super>(basic_interactable_component):
    OnSimulate<override>()<suspends>:void =
        if:
            Parent := Entity.GetParent[]
            Keyring := Parent.GetComponent[keyring_component]
        then:
            loop:
                Agent := SucceededEvent.Await()
                Keyring.Give(Agent)

# ドアの entity に付ける
door_component<public> := class<final_super>(basic_interactable_component):
    @editable
    OpenHeight<public>:float = 300.0

    @editable
    OpenSeconds<public>:float = 5.0

    var MaybeKeyring<private>:?keyring_component = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Parent := Entity.GetParent[]
            Keyring := Parent.GetComponent[keyring_component]
        then:
            set MaybeKeyring = option{Keyring}

    # 鍵を持っていない人は、ここで断られる
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        MaybeKeyring?.HasKey[Agent]

    OnSimulate<override>()<suspends>:void =
        Closed := Entity.GetLocalTransform()
        Opened := transform:
            Translation := Closed.Translation + vector3{Up := OpenHeight}
            Rotation := Closed.Rotation
            Scale := Closed.Scale
        loop:
            SucceededEvent.Await()
            Entity.SetLocalTransform(Opened)
            defer:
                Entity.SetLocalTransform(Closed)
            Sleep(OpenSeconds)
```

## 全体の流れ
1. 鍵を操作すると、親の`keyring_component`が「その人は鍵を持っている」と記録します。
2. ドアは開始時に、親の`keyring_component`を探して覚えます。
3. ドアを操作できるかは`CanInteract`が決め、鍵の無い人はここで断ります。
4. 操作が成功したらドアを上げ、`OpenSeconds`後に戻します。

鍵とドアは互いを知りません。どちらも親にある記録係だけを見ているので、鍵を2つ置く、ドアを増やす、といった変更はentityを足すだけで済みます。抜けた人の後始末も、記録係の1か所にまとまります。

## 解説
### 持ち主の記録は、鍵でもドアでもない場所に置く
```verse
# 断片
    var Holders<private>:[agent]logic = map{}
```
記録を鍵のcomponentに持たせると、ドアは「どの鍵か」を知る必要があります。親に1つ置けば、鍵は書くだけ、ドアは読むだけです。`private`にして`Give`と`HasKey`だけを公開しているので、記録の形を変えても使う側は直さずに済みます。鍵は`agent`にしているので、復帰して体が替わっても持ったままです。

### 「持っている」は、行があるかではなく値で調べる
```verse
# 断片
    HasKey<public>(Agent:agent)<decides><reads>:void =
        Holders[Agent]?
```
この1行には失敗の場所が2つあります。mapに行が無ければ`Holders[Agent]`が失敗し、値が`false`なら`?`が失敗します（[logic](../../verse-language/logic.md)）。`?`を落とすと「行があるか」だけになり、鍵を取り上げて`false`を入れた人も通ってしまいます。

`logic`を返さず`<decides>`にしているのは、呼ぶ側が`CanInteract`という失敗する関数だからです。そのまま1行の条件として並べられます。読むだけなので、指定子は`<reads>`です。

### 断る条件は、親の判定の後ろに足す
```verse
# 断片
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        MaybeKeyring?.HasKey[Agent]
```
`<decides>`の関数の本体は、並んだ行が全部成功して初めて成功します。`if`を重ねなくても「親の判定を通り、かつ鍵がある」になります。`(super:)`の行を省くと、`Disable`などの親側の判定を飛ばしてしまいます（[CanInteract](../../verse-api/Verse/interactable_component/CanInteract.md)）。

`SucceededEvent`を受けてから鍵を調べる作りもできますが、その場合は操作が一度成功してから何も起きない、という見え方になります。`CanInteract`なら、操作が始まる前に断れます。

### 記録係が見つからないドアは、開かないドアになる
```verse
# 断片
    var MaybeKeyring<private>:?keyring_component = false
```
親をたどる処理は開始時の1回だけにして、結果をoptionで持ちます。見つからなければ空のままで、`MaybeKeyring?`が失敗するため、誰も開けられません。置き方を間違えたときに、鍵なしで開く側へ倒れない形です。鍵の側は`OnSimulate`の中だけで使うので、フィールドにせず`if:`で取り出してそのまま`loop`に入ります。`Parent`と`Keyring`はどちらが欠けても同じ扱いなので、1つの`if`に並べています。

### 閉じた位置は、動かす前に1回だけ覚える
```verse
# 断片
        Closed := Entity.GetLocalTransform()
        Opened := transform:
            Translation := Closed.Translation + vector3{Up := OpenHeight}
```
閉じるたびに「今の位置から下げる」と、ずれが積み重なることがあります。開始時の`Closed`に戻す形なら、何回開いても同じ場所です。Localの値なので、親ごと動かしてもドアの相対位置は保たれます（[SetLocalTransform](../../verse-api/Verse/entity/SetLocalTransform.md)）。この書き換えは補間をせず、指定した値に置き換えるものです。

### 開いている間の操作は、待っていないので拾わない
`loop`は「待つ → 開ける → 眠る → 閉める」を順に進みます。`Sleep`の間は`SucceededEvent.Await()`にいないため、その間の操作で閉まる時刻が延びることはありません。閉じる行を`defer`に入れているのは、`Sleep`の途中で止められても、開いたままのドアを残さないためです（[defer](../../verse-language/defer.md)）。延長したい場合は、`Sleep`と次の操作待ちを`race`させる形に変えます（[race](../../verse-language/race.md)）。

## 置き方
1. 空のentityを作り、`keyring_component`を付けます。
2. その直接の子に、鍵のentityとドアのentityを作ります。
3. 鍵には`mesh_component`と`key_component`、ドアには`mesh_component`と`door_component`を付けます。
4. ドアの`OpenHeight`（上がる高さ）と`OpenSeconds`（閉まるまでの秒数）を設定します。
5. 必要なら、`CannotInteractMessage`に「鍵がありません」などの文面を入れます。

## 「こうしたい」のとき
### 鍵を使ったら無くなるようにしたい
`keyring_component`に取り上げる関数を足し、ドアが開くときに呼びます。

```verse
# 断片（keyring_component に足す）
Take<public>(Agent:agent):void =
    if (set Holders[Agent] = false) {}
```

ドアの`OnSimulate`では`Agent := SucceededEvent.Await()`で受け取り、`MaybeKeyring?`を取り出して`Take(Agent)`を呼びます。

### 開けたら閉まらないようにしたい
`defer`のブロックと`Sleep`を消し、`loop`の代わりに1回だけ`Await`します。`defer`を残すと、開けた直後に閉まります。

## 気をつけること
- ドアが閉まる位置に人がいた場合の動き（挟まる、押し出される）は、UEFNで確かめてください。
- v43.12以前では、`interactable_component`に反応しない不具合がありました（[InteractableComponentFixes](../02_SceneGraphDesign/InteractableComponentFixes.md)）。
- 親は1つ上しか探していません。鍵やドアを別のentityの下に入れると、何も起きなくなります。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [interactable_componentのAPI](../../verse-api/Verse/interactable_component/README.md)
- [interactableの修正点と注意](../02_SceneGraphDesign/InteractableComponentFixes.md)
- [退出時の後片付け](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
