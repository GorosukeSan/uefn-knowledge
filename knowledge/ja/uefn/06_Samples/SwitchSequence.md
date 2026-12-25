# スイッチを正しい順番で押すと開く扉

> 要約: 「赤、青、緑の順に押すと扉が開く」のような謎解きを作りたいときのサンプルです。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# スイッチが押されたことを親へ知らせるイベント
switch_pressed_event<public> := class(scene_event):
    Number<public>:int

# 各スイッチの entity に付ける
sequence_switch_component<public> := class<final_super>(component):
    # 押す順番。1 から始める
    @editable
    Number<public>:int = 1

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Button := Entity.GetComponent[interactable_component]):
            set Subscription = option{Button.SucceededEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (S := Subscription?):
            S.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        Entity.SendUp(switch_pressed_event{Number := Number})

# 扉にする entity に付ける
sequence_door_component<public> := class<final_super>(component):
    Open<public>():void =
        for (Mesh : Entity.GetComponents(), Door := mesh_component[Mesh]):
            set Door.Visible = false
            set Door.Collidable = false
            set Door.Queryable = false

# スイッチと扉の親の entity に付ける
switch_sequence_component<public> := class<final_super>(component):
    # 正解に必要なスイッチの数
    @editable
    SwitchCount<public>:int = 3

    # 次に押してほしい番号
    var Expected:int = 1
    var Solved:logic = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Pressed := switch_pressed_event[SceneEvent]):
            Press(Pressed.Number)
            return true
        false

    Press(Number:int):void =
        if (not Solved?):
            if (Number = Expected):
                set Expected += 1
            else if (Number = 1):
                set Expected = 2
            else:
                set Expected = 1
            Print("progress: {Expected - 1} / {SwitchCount}")
            if (Expected > SwitchCount):
                set Solved = true
                OpenDoors()

    OpenDoors():void =
        for (Child : Entity.GetEntities(), Door := Child.GetComponent[sequence_door_component]):
            Door.Open()
```

## 全体の流れ
1. スイッチは押されると、自分の番号を`switch_pressed_event`にして親へ送ります。
2. 親は受け取った番号を、次に待っている番号と比べて進み具合を更新します。
3. 次に待つ番号がスイッチの数を超えたら、子の扉を開きます。

スイッチは番号を送るだけ、扉は開くだけ、順番を覚えるのは親だけです。スイッチと扉がお互いを知らないので、スイッチを増やしても扉を足しても、ほかの2つは書き直さずに済みます。

## 解説
### 直接呼ばずに、親へ向かって知らせる
```verse
        Entity.SendUp(switch_pressed_event{Number := Number})
```
`SendUp`は自分のentityから祖先へだけ届きます。スイッチは親のclassを知らなくてよく、親を差し替えても動きます。そのかわり、兄弟や、別の親の下にあるentityには届かず、エラーも出ません。スイッチを親の下に置くことが、このコードの前提です（[SendUpの届く範囲](../02_SceneGraphDesign/SceneEventRouting.md)）。

### 使うイベントだけを受け取って、そこで止める
```verse
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Pressed := switch_pressed_event[SceneEvent]):
            Press(Pressed.Number)
            return true
        false
```
`OnReceive`にはいろいろな型の`scene_event`が来るので、`switch_pressed_event[SceneEvent]`で型を確かめます。違う型ならこの変換が失敗して、最後の`false`に進みます。`true`を返すと「ここで処理を終えた」ことになり、それより上へは送られません。パズルを入れ子に置いても、外側の扉の順番に混ざりません（[OnReceive](../../verse-api/Verse/component/OnReceive.md)）。

### 間違えた1番は、1番を押したことにする
```verse
            if (Number = Expected):
                set Expected += 1
            else if (Number = 1):
                set Expected = 2
            else:
                set Expected = 1
```
3つの場合は同時には起きないので、`else if`でつなぎます。比べる相手が定数ではなく変数の`Expected`なので、`case`ではなく`if`です。上の2つはどちらを先に書いても結果は同じですが、「正解か」を先に見ると、真ん中の分岐は「間違えて1番を押した」場合だけになり、読んだとおりの意味になります。

真ん中の分岐が無いと、途中で1番を押し直した人はもう一度1番を押すことになります。

### クリアの判定は、分岐の外に1回だけ書く
```verse
            if (Expected > SwitchCount):
                set Solved = true
                OpenDoors()
```
進み具合がどの分岐で変わっても、判定はこの1か所を通ります。クリアの判定は「どの分岐を通ったか」と関係ないので、分岐とは別の`if`として後ろに並べます。分岐の中に書くと、進め方を足すたびに判定も書き足すことになります。

外側の`if (not Solved?):`は、開いた後の入力を丸ごと無視するためのものです。無いと、クリア後に押したスイッチで`Expected`が戻り、もう一度順番を通すと`OpenDoors`がまた呼ばれます。

### 進み具合は親に1つだけ持つ
```verse
    # 次に押してほしい番号
    var Expected:int = 1
    var Solved:logic = false
```
`OnPressed`は`agent`を受け取りますが、親へは番号しか送っていません。進み具合は全員で共通になり、手分けして押せます。一人ずつ解かせたい場合は、eventに押した人を持たせて、親で人ごとに`Expected`を持つ形に変えます。

### 扉は「型で絞るfor」で開ける
```verse
        for (Child : Entity.GetEntities(), Door := Child.GetComponent[sequence_door_component]):
            Door.Open()
```
扉でない子（スイッチ）は条件で失敗して、本体を実行せずに次の子へ進みます。外れた子にすることが無いので、本体の`if`ではなく条件に置いています。扉が何枚あっても、この2行のままです。`GetEntities`が返すのは直接の子だけなので、扉を孫に置くと開きません。

### サブスクライブはoptionで持って、終わるときに外す
```verse
            set Subscription = option{Button.SucceededEvent.Subscribe(OnPressed)}
```
`interactable_component`が無ければサブスクライブしないので、持つ型は`?cancelable`です。`Subscribe`の戻り値を捨てると、componentが終わってもサブスクライブが残る場合があります（[Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)）。

## 置き方
1. 親のentityを1つ作り、`switch_sequence_component`を付けて、`SwitchCount`にスイッチの数を入れます。
2. 子にスイッチのentityを作り、メッシュと`basic_interactable_component`と`sequence_switch_component`を付けます。
3. `Number`に押す順番を1から重ならないように入れます。
4. 子に扉のentityを作り、扉のメッシュと`sequence_door_component`を付けます。

## 「こうしたい」のとき
### スイッチの数を自動で数えたい

```verse
OnBeginSimulation<override>():void =
    (super:)OnBeginSimulation()
    var Count:int = 0
    for (Child : Entity.GetEntities(), Child.GetComponent[sequence_switch_component]):
        set Count += 1
    set SwitchCount = Count
```

置き忘れと数字のずれを防げます。このときは`SwitchCount`の宣言に`var`を付けます。

### 時間内に押し切らせたい

```verse
# 数字が変わらないまま時間が過ぎたら最初に戻す
ResetSeconds:float = 5.0
var Generation:int = 0

ResetLater(Ticket:int)<suspends>:void =
    Sleep(ResetSeconds)
    if (Ticket = Generation, not Solved?):
        set Expected = 1

Advance():void =
    set Generation += 1
    spawn{ResetLater(Generation)}
```

`Press`で`Expected`を進める2か所（番号が合った所と、間違えて1番を押した所）から`Advance()`を呼びます。片方だけだと、1番を押し直したときに前に始めた待ち時間の処理が残り、5秒より早く戻ってしまいます。5秒以内に次が押されなければ、最初に戻ります。`Generation`の番号を比べて、前に始めた処理は無視しています。

## 気をつけること
`switch_sequence_component`は、スイッチの親か、それより上のentityに付けてください。`SendUp`は祖先へ届くので、祖先ではない所に置くと受け取れません。

扉は`Visible` / `Collidable` / `Queryable`の3つをオフにしています。v44.10では、`Collidable = false`だけだと人はまだ止まります（[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)）。

`Number`が重なったり抜けたりすると、解けなくなります。

## 関連
- [interactable_component](../../verse-api/Verse/interactable_component/README.md)
- [scene_eventのルーティング](../02_SceneGraphDesign/SceneEventRouting.md)
- [Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)
- [全部の床に同時に乗ると開く扉](PressurePlates.md)
- [鍵を取った人だけが開けられるドア](KeyAndDoor.md)
