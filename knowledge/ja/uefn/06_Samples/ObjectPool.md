# 置いた小道具を使い回して何度も出す

> 要約: 落ちてくる岩や的のように、同じ物を何度も出したいのに、生成と削除を繰り返したくないときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 置いておいた小道具を、出す・しまうで使い回す
prop_pool_device := class(creative_device):

    @editable
    SpawnButton:button_device = button_device{}

    # 使い回す小道具。置いた数が同時に出せる上限
    @editable
    Props:[]creative_prop = array{}

    # 出す場所の目印
    @editable
    SpawnMarker:creative_prop = creative_prop{}

    @editable
    LifetimeSeconds:float = 5.0

    # 終わったら、出ている分の待ちを打ち切る合図
    EndedEvent:event() = event(){}

    var FreeIndexes:[]int = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set FreeIndexes = array{}
        for (Index -> Prop : Props, Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
        set Subscriptions = array{SpawnButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        EndedEvent.Signal()

    OnPressed(Agent:agent):void =
        if:
            Index := FreeIndexes[0]
            Prop := Props[Index]
            Rest := FreeIndexes.RemoveElement[0]
        then:
            # 先頭を取り出してから使う
            set FreeIndexes = Rest
            spawn:
                Use(Index, Prop)
        else:
            Print("空きがない")

    Use(Index:int, Prop:creative_prop)<suspends>:void =
        if:
            SpawnMarker.IsValid[]
            Marker := SpawnMarker.GetTransform()
            # 目印の大きさまで写さないよう、位置と向きだけを渡す
            Prop.TeleportTo[Marker.Translation, Marker.Rotation]
        then:
            Prop.Show()
            # 前に出したときの勢いを消す（物理が無効なら何も起きない）
            Prop.SetLinearVelocity(vector3{})
            Prop.SetAngularVelocity(vector3{})
            race:
                Sleep(LifetimeSeconds)
                EndedEvent.Await()
        # 出せなくても返す。壊された物だけは一覧に戻さない
        if (Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```

## 全体の流れ
1. 開始時に小道具を全部隠し、空いている物の番号を`FreeIndexes`に並べます。
2. ボタンが押されたら、先頭の番号を一覧から抜いて、`Use`を`spawn`します。
3. `Use`は目印へ移して表示し、時間が来るまで待ちます。
4. 隠して、番号を一覧の後ろへ戻します。

「どれが空いているか」を決めるのは`FreeIndexes`だけで、抜く所と戻す所が1つずつです。小道具の見た目や位置を調べて空きを判断する必要がありません。

## 解説
### 小道具そのものではなく、番号を貸し出す
```verse
# 断片
    var FreeIndexes:[]int = array{}
```
持つのは、`Props`の中の位置です。空きの一覧だけが増減し、`Props`は編集画面で入れたまま変わりません。`Use`にも番号を渡しておくので、返すときに「何番だったか」を探し直さずに済みます。

### 壊れている物は最初から並べない
```verse
# 断片
        for (Index -> Prop : Props, Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```
`IsValid[]`を条件に置くと、無効な小道具は本体が1行も実行されず、次へ進みます。外れた物にすることは無いので、本体で`if`に分けていません。`Index`は元の配列の位置のままなので、途中を飛ばしても番号はずれません（[for](../../verse-language/for.md)）。

### 抜けたことが確かになってから使う
```verse
# 断片
        if:
            Index := FreeIndexes[0]
            Prop := Props[Index]
            Rest := FreeIndexes.RemoveElement[0]
        then:
```
空なら`FreeIndexes[0]`で失敗して「空きがない」に進みます。3つの式はどれが失敗しても扱いが同じなので、1つの条件にまとめています。

`RemoveElement`は元の配列を書き換えず、抜いた後の新しい配列を返します。`then:`で`set FreeIndexes = Rest`してから`spawn`するのが大事な順番です。一覧に残したまま待つと、次に押した人が同じ物を使います。

### 待つ処理はspawnで切り離す
`OnPressed`はイベントのハンドラで、`<suspends>`ではありません。`Sleep`する`Use`は`spawn`で別のタスクにします。押すたびに1つずつ動くので、何個か同時に出ていても互いに待ちません（[spawn](../../verse-language/spawn.md)）。

`spawn`したタスクは呼び出し元と一緒には止まりません。そこで`EndedEvent`と`Sleep`を`race`させ、`OnEnd`の`Signal`で待ちを打ち切れるようにしています。

### 移動できなくても、返す処理は通る
```verse
# 断片
        # 出せなくても返す。壊された物だけは一覧に戻さない
        if (Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```
`TeleportTo`は失敗することがあるので、位置の確認と一緒に`if:`の条件に並べ、移れたときだけ表示して待ちます。一覧へ返す処理は、その`if`の外に置きます。中に入れると、移れなかった小道具が二度と戻らず、出せる数が減っていきます。

返す前にもう一度`IsValid[]`を見るのは、待っている間に壊されることがあるからです。壊れた物を戻すと、その番が来るたびに「押したのに何も出ない」回ができます。

### 目印からは位置と向きだけを借りる
`GetTransform`で得たtransformには大きさも入っています。丸ごと渡すと小道具の大きさが目印と同じになるので、`TeleportTo[Marker.Translation, Marker.Rotation]`の形を選んでいます。

## 置き方
1. このdeviceとボタンを置きます。
2. 使い回す小道具を必要な数だけ置き、Propsに全部入れます。
3. 出したい場所に目印の小道具を置き、SpawnMarkerに入れます。
4. LifetimeSecondsで、出ている時間を決めます。

## 「こうしたい」のとき
### 空きがなくても必ず出したい
```verse
# 断片: 空きがないときは、いちばん古いものを回して使う。FreeIndexes の代わりに順番の番号を持つ
    var NextIndex:int = 0

    OnPressed(Agent:agent):void =
        if:
            Prop := Props[NextIndex]
            SpawnMarker.IsValid[]
            Marker := SpawnMarker.GetTransform()
            Prop.TeleportTo[Marker.Translation, Marker.Rotation]
        then:
            Prop.Show()
        if (Next := Mod[NextIndex + 1, Props.Length]):
            set NextIndex = Next
```
番号を順番に回すので、足りないときはいちばん古い物が移ってきます。弾の跡や足あとのような飾りに向いています。

### 自動で出し続けたい
```verse
# 断片: 一定の間隔で自動的に出す。OnBegin の最後に足す
        loop:
            Sleep(1.0)
            if (Index := FreeIndexes[0], Prop := Props[Index], Rest := FreeIndexes.RemoveElement[0]):
                set FreeIndexes = Rest
                spawn:
                    Use(Index, Prop)
```
ボタンの代わりに時間で出します。空きがない回は何もしません。

## 気をつけること
[Hide](../../verse-api/Fortnite/creative_prop/Hide.md)は見た目と当たりを消すだけです。物理で動く小道具のために、出すときに速度と回転を0にしていますが、物理を有効にした島での動きは確認していません。

小道具に付けた色や材質などを途中で変えた場合は、出すときに自分で元へ戻してください。

Propsの小道具に同じ物を2回入れると、1つを2人で使うことになります。登録するときに重なりがないか見てください。

Scene Graphのentityを実行中に増やしたい場合は、作り方が別です。[実行時に entity を作る](../02_SceneGraphDesign/RuntimeEntityConstruction.md)を参照してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動きと、断片のコード。

## 関連
- [creative_prop.TeleportTo](../../verse-api/Fortnite/creative_prop/README.md)
- [実行時に entity を作る](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
