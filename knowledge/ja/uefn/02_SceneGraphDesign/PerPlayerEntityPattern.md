# プレイヤーごとの entity / オブジェクト生成パターン

> 要約: プレイヤーごとのHUDや状態を各機能がバラバラに持つと、退出時の消し忘れや途中参加の取りこぼしが起きます。それを防ぐ、生成と後片付けを1か所にまとめる書き方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した。v44.10 で確かめた点は「確認したこと」に書いた）

## バラバラに持つと困ること

プレイヤー別の処理を、各機能が`[player]`のmapで個別に持つと、退出時の掃除漏れや途中参加の取りこぼしが起きます。また、自分にだけ見えるようなプレイヤー単位の表示は、entity単位でしか出し分けできません。

それなら、プレイヤーのentityに直接付ければいいのでは、と思うかもしれません。ところが`player`や`agent`のentityには、自作componentも子entityも付きません。`AddComponents`や`AddEntities`はエラーを出さずに無視され、付くのはtagだけでした（確認済み（v44.10））。

そのため、プレイヤーごとのslot entityやコントローラーオブジェクトを別に作り、そこにデータを持たせます。大きく分けると、slotの下にview entityを作る方式と、コントローラーオブジェクトに集約する方式があります。

## 作り方

ここに出てくる`player_registry_component`、`player_added_event`、`player_view_set`、`player_controller`などは、この説明のために書いた自作の名前です。公式の型ではありません。

### 方式A: player_registry → slot → attachment → view（entity木）

```
SimulationEntity
└─ PlayerRegistry (player_registry_component)
   ├─ Slot_P1  ← 参加者ごとに実行時生成
   │  ├─ View_Hud   (hud_view_component)   ← attachment が作る
   │  └─ View_Input (input_view_component)
   └─ Slot_P2 ...
```

registryが参加者ごとにslot entityを子に作り、`player_added_event` / `player_removed_event`を全体へ送ります。

attachmentの基底componentは抽象で、`CreateView`を派生が実装します。起動すると全slotの下にviewを作り、途中参加者にはaddedイベントを受けて作ります。停止するときは`detach_event{Source}`を送って、viewに自分を消させます。

元のcomponentからの知らせは、forwardイベントでviewへ送ります。同じ人のview同士は、slotからSendDownする`player_event`でやりとりします（SendToPlayer）。

attachmentの派生は、1つのentityに1つまでです。同じ親の下に別のentityを作って、1つずつ付けてあげます。

### 方式B: プレイヤーごとのコントローラーオブジェクト

```verse
# 断片（player_state は自作の enum）
player_controller<public> := class:
    Player<public>:player
    var State<public>:player_state = player_state.Idle
    var Cancelables:[]cancelable = array{}
    var AttachedEntities:[]entity = array{}
    DisposedEvent<public>:event() = event(){}
    Dispose<public>():void =
        for (C : Cancelables):
            C.Cancel()
        for (E : AttachedEntities):
            E.RemoveFromParent()
        DisposedEvent.Signal()
```

Managerが`[player]player_controller`を持つ形です。参加したら生成して`spawn{Run()}`し、退出したら`Dispose()`してmapから取り除きます。

他のcomponentは、`race: Controller.DisposedEvent.Await() / loop: ...`と書くだけで大丈夫です。退出したときに、そのプレイヤー用のループが終わります。

遊んでいる場所などの状態と`StateChangedEvent`、Widget、参照カウント式のロック、付属のentityも、ここに集めます。

#### 使用例: 方式Bを通しで書く

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

player_session := class:
    Player:player
    DisposedEvent:event() = event(){}

    Run()<suspends>:void =
        race:
            DisposedEvent.Await()
            loop:
                Sleep(1.0)
                Print("tick")

player_session_component<public> := class<final_super>(component):
    var Sessions<private>:[player]player_session = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # 先にいる人を作り、その後で途中参加と退出を購読する
            for (Player : Playspace.GetPlayers()):
                Add(Player)
            set Subscriptions = array{
                Playspace.PlayerAddedEvent().Subscribe(Add),
                Playspace.PlayerRemovedEvent().Subscribe(RemovePlayer)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> Session : Sessions):
            Session.DisposedEvent.Signal()
        set Sessions = map{}
        (super:)OnEndSimulation()

    Add<private>(Player:player):void =
        if (not Sessions[Player]):
            Session := player_session{Player := Player}
            if (set Sessions[Player] = Session):
                spawn{Session.Run()}

    RemovePlayer<private>(Player:player):void =
        if (Session := Sessions[Player]):
            Session.DisposedEvent.Signal()
        var Rest:[player]player_session = map{}
        for (Key -> Value : Sessions, Key <> Player):
            if (set Rest[Key] = Value) {}
        set Sessions = Rest
```
（型チェック済み・v44.10）

人ごとの処理は`player_session`が持ち、退出でもcomponentの終了でも`DisposedEvent`で止まります。mapに残った分も消すので、次のラウンドに持ち越しません。型チェックまでで、UEFNでは動かしていません。

### 方式C: viewを作る部品をフィールドで持つ（attachment基底を継承しない）

方式Aの抽象基底を継承する代わりに、`player_view_set`のような部品を**フィールド**で持つ形です。viewを作る関数値（コールバック）を渡してあげます。これが`CreateView`に当たります。

```verse
# 断片（player_view_set・hud_view_component は自作の部品）
hud_component<public> := class<final_super>(component):
    var Views<private>:player_view_set = player_view_set{}    # slot ごとの view entity と後片付けを持つ部品
    OnSimulate<override>()<suspends>:void =
        Views.Run(Entity, MakeHudView)                       # 既存プレイヤー → 途中参加 → 退出時の削除を部品が担う
    MakeHudView<private>(Player:player):component = hud_view_component{Player := Player}
```

この例では、既存プレイヤー、途中参加、退出時の削除を、部品がまとめて担当しています。

方式Aの「1つのentityに派生は1つ」という制約が無くなり、1つのcomponentが複数種類のviewを持てます。継承の段も増えないので、componentは`class<final_super>(component)`の具象のままで大丈夫です（[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)の8）。

ただし、この方式は型チェックを通しただけで、UEFNのビルドと実行ではまだ確かめていません。

### 共通の原則

どの方式でも、次の5つは共通です。

1. 生成は「既存プレイヤーを先に処理 → PlayerAddedを購読」の順にします（[SubscriptionAndCancelables](SubscriptionAndCancelables.md)）。
2. 退出でも停止でも、viewや付属物が消えるようにします。detachイベントかDisposeを使います。
3. 依存する側のManagerは、コントローラーの生成後に引く必要があります。固定の`Sleep`で待たず、「準備完了event」をAwaitします。
4. 自分にだけ見せたい物は、実行時にentityを作って`SetPresentableToPlayers`します（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)）。v43以降で変わった可能性があり、まだ確かめていません。
5. プレイヤー単位の通知は、全体イベントで送らないでください。1人の達成が全員に効いてしまうので、プレイヤーを特定するイベントか状態にします。

## やりがちな失敗

機能ごとに`[player]`のmapを持って、退出時の掃除をそれぞれに任せると、漏れが出やすくなります。1つのentityにattachmentの派生を複数付けるのも避けてください。

## 確認したこと
- 確認済み（v44.10）: プレイヤーのentityには自作componentも子entityも付かず、付くのはtagだけだったこと。
- 未検証: このページの設計パターン。API名は、v43.00のdigestの宣言と照合しています。
- 未検証: 方式C（型チェックだけ）と、`SetPresentableToPlayers`で自分にだけ見せる手順。

## 関連
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [PlayerStateTags](PlayerStateTags.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
