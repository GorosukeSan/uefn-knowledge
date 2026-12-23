# Subscribe の cancelable 管理（二重購読の防止）

> 要約: ラウンドを重ねるとイベントの処理が二重・三重に呼ばれる、という人向けに、Subscribeの戻り値を必ず解除する仕組みを紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 戻り値を捨てると残ります
`listenable.Subscribe`は`cancelable`を返します。これを捨てると、componentのシミュレーションが終わっても購読が残る場合があります。

実際に、ラウンド再開のたびに`OnRoundStarted`や入場イベントが重複して呼ばれる不具合が、複数のファイルで繰り返し起きました。そのため、購読したら必ず解除する仕組みを、型（interface）や`cancelable_set`で作っておきましょう。

## 管理の仕方

### 1. まとめて持って、終了時に一括解除
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }

# 複数の cancelable を 1 つにまとめる
cancelable_set<public> := class(cancelable):
    Cancelables<public>:[]cancelable
    Cancel<override>()<transacts>:void =
        for (Item : Cancelables):
            Item.Cancel()

# 持っていれば解除する
(Subscription:?cancelable).CancelIfSet<public>()<transacts>:void =
    if (Active := Subscription?):
        Active.Cancel()

player_watch_component<public> := class<final_super>(component):
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # 購読（副作用のある呼び出し）は失敗コンテキストの外で行い、できた値を option{} に入れる
            AllSubscriptions := cancelable_set{Cancelables := array{
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded),
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}}
            set Subscription = option{AllSubscriptions}

    OnEndSimulation<override>():void =
        Subscription.CancelIfSet()
        set Subscription = false
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void = Print("参加")
    OnPlayerRemoved(Player:player):void = Print("退出")
```
（型チェック済み・v44.00）

参加と退出の2つの購読を`cancelable_set`にまとめて、OnEndSimulationでまとめて解除しています。解除する所が1つなので、解除の書き忘れが起きにくくなります。

`Device.SomeEvent.Subscribe(Handler)`のように戻り値を捨てる書き方は避けましょう。プレイヤーごとの購読は、`[agent]cancelable`のようにmapで持って、退出したときにCancelしてあげてください。

### 2. 解除の忘れを型で防ぐ
`cancelable_owner`というinterface（`AddCancelables` / `ClearCancelables`）を用意します。ラウンド終了と`OnEndSimulation`で`ClearCancelables`します。

ラウンド管理への購読は、`round_subscriber := interface(round_listener, cancelable_owner)`のような合成interfaceと、`Entity.BindRound(Self)`のような専用の関数を通すだけにします。直接Subscribeする書き方は、規約で禁止しておきましょう。

ただし、ラウンド開始前に外からEnableされるcomponentは注意が必要です。その購読を「ラウンド用cancelable」に入れると、開始時の一括解除で消えてしまいます。寿命ごとにcancelableを分けてください。

### 3. 状態は開始と終了の両方でリセット
ラウンド単位の状態を持ったままだと、ラウンドが切り替わってデバイスが初期化されても状態が残ります。`InProgress`のままで再生されない、といった具合です。

終了時に終了通知を送って状態を忘れ、開始時にも忘れるようにします。片方だけだと取りこぼします。

### 4. コールバックに追加データを渡す
Subscribeのコールバックには追加の引数を渡せないので、そのままではどのデバイスから来たか分かりません。

```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

# Subscribe のコールバックに追加のデータ（ここではボタンの番号）を付けて渡す
subscription_wrapper<public>(t:type) := class:
    ExtraData<public>:t
    OutputFunc<public>:tuple(agent, t) -> void
    InputFunc<public>(Agent:agent):void = OutputFunc(Agent, ExtraData)

button_panel_device<public> := class(creative_device):
    @editable
    Buttons<public>:[]button_device = array{}

    var Subscriptions<private>:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # for は式の配列を返すので、cancelable の配列をそのまま受け取れる
        set Subscriptions = for (Index -> Button : Buttons):
            Button.InteractedWithEvent.Subscribe(
                subscription_wrapper(int){ExtraData := Index, OutputFunc := OnButtonPressed}.InputFunc)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # どのボタンから来たかを Index で受け取る
    OnButtonPressed(Agent:agent, Index:int):void =
        Print("ボタン {Index} が押された")
```
（型チェック済み・v44.00）

そこで、データと呼び先を持つクラスを1つ挟んでいます。同じ種類のデバイスを複数まとめて1つのハンドラで受ける場合は、これが必須です。クラスが要るのは、ネスト関数（クロージャ）とラムダがv43.00の時点のUEFNでは使えないためです。

### 5. トランザクションと自前のevent
SubscribeとCancelは、トランザクションに参加します。失敗した失敗コンテキストの中でSubscribeすると、無かったことになります。Cancelも取り消されて、購読が残ります。

v43のdigestでは、`subscribable.Subscribe`と`cancelable.Cancel`はどちらも`<transacts>`です。デバイスのlistenableも自前の`event`も同じ`subscribable`を実装しているので、型の上では全部に当てはまります。実行時の動きはまだ確認していませんが、購読とcancelableの保存は失敗コンテキストの外で行ってください。

自前の`event(t)`もSubscribeできて、戻り値は同じ`cancelable`です。コールバックはちゃんと呼ばれ、`Cancel()`の後は呼ばれません。1の`cancelable_set`などの管理がそのまま使えます（[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。v42までは、デバイスなどのlistenableだけがSubscribeの対象でした。

標準APIも、`modifier_stack.AddModifier`などは「登録すると`cancelable`が返る」形です。自分で登録APIを作る場合も同じ形にそろえておくと、管理を使い回せるのでオススメです。

### 6. 全員への通知は人数の2乗で増えます
「通知を通すかどうかを決める前に、全員へ停止を出す」処理が退出の知らせのたびに呼ばれると、数が一気に増えます。20人が一斉に出る場面では、1フレームに約230回（20＋20＋190）同じ装置へ飛ぶ計算です。通知の入口は1回にまとめましょう。

毎秒シーン全体へ`SendDown`して全componentの`OnReceive`を呼ぶ作りも、受け取るcomponentが数種類だけなら要りません。受け手を限定して、直接リスナーにします。どちらもコードを読んだ上での見積もりで、実際の負荷はまだ測っていません。

### 7. セッション寿命のストアは作り直しのたびに破棄する
セッション寿命のストアやモジュール変数がcomponentやwidgetを持ち続けると、pushやラウンドの再開でsimulationが作り直されたときに困ります。消えた参照を使って、NULL参照のエラーになります。

小さな共有ヘルパーで作り直しのときに破棄するか、ほかのentityのcomponentはラウンドごとに取り直してください。

ただし、一括で破棄する直し方には副作用があります。登録した直後に一括破棄を呼ぶと、自分の購読まで消えてしまいます。「自分のsimulationの終了時に自分の登録だけを外し、新しいモノが開始時に上書きする」という外し方にしましょう。この節もUEFNではまだ確認していません。

## 確認したこと
- 公式ドキュメント: SubscribeとCancelがトランザクションに参加すること、クロージャとラムダが使えないこと（v43.00の時点）。
- digestの宣言: `Subscribe`と`Cancel`が`<transacts>`であること。
- 確認済み（v43.00）: 自前の`event(t)`のコールバックが呼ばれ、`Cancel()`の後は呼ばれないこと。
- 未検証: トランザクションの取り消しの実行時の動き、6の人数の2乗の見積もり（実負荷は未測定）、7のストアの破棄。

## 関連
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ConcurrencyRules](ConcurrencyRules.md)
