# Subscribe の cancelable 管理（二重購読の防止）

> 要約: `listenable.Subscribe` の戻り値 `cancelable` を捨てると購読が解除されず、ラウンドをまたいでハンドラが二重・三重に発火する。購読したら必ず解除登録する仕組みを、型（interface）や `cancelable_set` で強制する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- `Subscribe` は `cancelable` を返す。捨てると component のシミュレーションが終わっても購読が残る場合があり、ラウンド再開のたびに `OnRoundStarted` や入場イベントが重複して呼ばれた（複数ファイルで同じ不具合が再発）。
- ラウンド単位の状態を保持したままにすると、ラウンド切替でデバイスが初期化されても状態が残る（例: `InProgress` のまま再生されない）。
- `Subscribe` のコールバックには追加の引数を渡せないため、どのデバイスから来たかを判別できない。

## 解決策
### 1. cancelable をまとめて保持し、終了時に一括解除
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

### 2. 「購読したが解除登録を忘れた」を型で書けなくする
- `cancelable_owner` interface（`AddCancelables` / `ClearCancelables`）を用意し、ラウンド終了・`OnEndSimulation` で `ClearCancelables`。
- ラウンド管理への購読は `round_subscriber := interface(round_listener, cancelable_owner)` のような合成 interface と、`Entity.BindRound(Self)` のような専用関数経由に限定する。直接 Subscribe する書き方を規約で禁止する。
- 注意: ラウンド開始前に外部から Enable される component の購読を「ラウンド用 cancelable」に入れると、ラウンド開始時のラウンド用 cancelable の一括解除で消える。寿命ごとに cancelable を分ける。

### 3. ラウンド単位の状態はラウンド開始・終了の両方でリセット
終了時に終了通知を送って状態を忘れ、開始時にも忘れる（片方だけだと取りこぼす）。

### 4. コールバックに追加データを渡すラッパー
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
複数の同種デバイスを1つのハンドラで受ける場合に必須（使わずに判別できなくなった例がある）。このラッパークラスが必要なのは、ネスト関数（クロージャ）とラムダが v43.00 時点の UEFN では使えないため（公式ドキュメント）。

### 5. 公式ドキュメント・digest による補足
- Subscribe と Cancel はトランザクションに参加する。失敗した失敗コンテキストの中で行った Subscribe は無かったことになり、Cancel も取り消されて購読が残る（公式ドキュメント）。v43 digest で `subscribable.Subscribe` と `cancelable.Cancel` はどちらも `<transacts>` で、デバイスの listenable・自前の `event`（v43〜）も同じ `subscribable` を実装しているので、型の上では全部に当てはまる（digest の宣言）。実行時の確認は未検証。購読と cancelable の保存は失敗コンテキストの外で行う。
- v43 からは自前の `event(t)` も Subscribe でき、戻り値は同じ `cancelable`。実行時にもコールバックが呼ばれ、`Cancel()` のあとは呼ばれない（確認済み（v43.00））。1 の `cancelable_set` などの管理方法がそのまま使える（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。v42 まではデバイスなどの listenable だけが Subscribe の対象だった。
- 標準 API でも「登録 → 解除」は `cancelable` を返す形に統一されている（`modifier_stack.AddModifier` など）。自作の登録 API も `cancelable` を返す形にそろえると、同じ管理方法が使える。

### 6. 退出・入場の知らせごとに全員へ通知すると人数の 2 乗で増える（未検証: コードを読んだ上での見積もりで、実負荷は未測定）
- 「流すかを決める前に全員へ停止を出す」処理が退出の知らせのたびに呼ばれると、20 人が一斉に出る場面で 1 フレームに約 230 回（20＋20＋190）同じ装置へ飛ぶ。通知の入口は 1 回にまとめる。
- 毎秒シーン全体へ `SendDown` して全 component の `OnReceive` を呼ぶ作りも、受け取る component が数種類だけなら不要。受け手を限定して直接リスナーにする。

### 7. セッション寿命のストアは、再構築のたびに破棄する（未検証）
- セッション寿命のストアやモジュール変数が component・widget を持ち続けると、push やラウンドの再開で simulation が作り直されたとき、消えた参照を使って NULL 参照のエラーになる。共有の小さなヘルパーで再構築時に破棄するか、他の entity の component はラウンドごとに取り直す。
- 一括で破棄する修正は副作用が出うる。登録した直後に一括破棄を呼ぶと、自分の購読まで消える。古い参照の外し方は「自分の simulation の終了時に自分の登録だけを外し、新しいものが開始時に上書きする」。

## アンチパターン
- `Device.SomeEvent.Subscribe(Handler)` の戻り値を捨てる。
- プレイヤーごとの購読を map に入れずに張りっぱなしにする（`[agent]cancelable` で持ち、退出時に Cancel）。

## 関連
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ConcurrencyRules](ConcurrencyRules.md)
