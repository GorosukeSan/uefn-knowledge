# セーブデータの運用設計（いつ読む・書く・復元する）

> 要約: 退出者のセーブでエラーになる、参加直後に空の手持ちで上書きする。そんな事故を防ぐ、読み書きと復元のタイミングをまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## ここでつまずきやすい

セーブデータで困るのは、型よりも「いつ触るか」の方です。退出したプレイヤーをキーに読み書きするとランタイムエラーになり、退出後はそもそもセーブに書けません。

参加直後はインベントリが空です。復元の前に定期保存が走ると、「空の手持ち」でセーブを上書きしてしまいます。参加通知がラウンド開始で既存プレイヤーにも再送される設計では、初期化や付与が二重に走ります。

また、persistableのフィールドやenumの値を削除すると、既存のセーブが壊れます。なお、Verseの型の制約やweak_mapの書き方そのものは、[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)などを見てください。

### 1. 入口を1つにし、アクティブ確認を中で行う

セーブに触る関数は、「取得」と「書き込み」の2つの`<decides><transacts>`関数だけにします。先頭で`Player.IsActive[]`を確認すると、呼ぶ側は失敗の扱いを必ず書くことになります。

取得でも書き込みでも、アクセスのたびに毎回確かめます。呼ぶ側が確認済みのはず、と思い込んで省かないでください。コイン数の取得のような公開する便利関数は、失敗時の値（0 / false / 空 / 失敗enum）を中で決めます。未登録のときだけ既定値を保存して、既存のレコードは上書きしません。

それと、moduleスコープの`weak_map(player, …)`（persistent var）は、公開後に消せません。型も変えられず、足すだけです（公式ドキュメント）。下のサンプルのSaveDataもその1つです。

#### 取得する・加算する

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

player_save<public> := class<final><persistable>:
    DataVersion<public>:int = 1
    Coins<public>:int = 0

# 公開後はこの変数を消さない・名前や型を変えない（足すだけ）。persistent var の上限 6 個に数える
var SaveData:weak_map(player, player_save) = map{}

# 入口 1: 取得。退出済みなら失敗する
GetSave<public>(Player:player)<decides><transacts>:player_save =
    Player.IsActive[]
    SaveData[Player]

# 公開する便利関数: 失敗時の値（0）は中で決める
GetCoins<public>(Player:player):int =
    if (Save := GetSave[Player]):
        Save.Coins
    else:
        0

# 入口 2: 書き込み。未登録なら既定値から始め、全項目を写して書く
AddCoins<public>(Player:player, Amount:int)<decides><transacts>:void =
    Player.IsActive[]
    Old := if (Existing := SaveData[Player]) then Existing else player_save{}
    set SaveData[Player] = player_save{DataVersion := Old.DataVersion, Coins := Old.Coins + Amount}

# 呼び出し側: ボタン（購入完了などの代わり）が押されたら報酬を足す。失敗（退出済み）はここで扱いを決める
reward_component<public> := class<final_super>(component):
    @editable
    var RewardButton<public>:?button_device = false

    var ButtonSubscription:?cancelable = false

    OnSimulate<override>()<suspends>:void =
        if (Button := RewardButton?):
            set ButtonSubscription = option{Button.InteractedWithEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (Subscription := ButtonSubscription?):
            Subscription.Cancel()
        set ButtonSubscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            GiveReward(Player)

    GiveReward(Player:player):void =
        if (AddCoins[Player, 10]):
            Print("報酬を保存した（合計 {GetCoins(Player)}）")
        else:
            Print("退出済みのため保存しなかった")
```

ボタンが押されたら報酬を足すサンプルです（ボタンは購入完了などの代わりです）。取得だけならGetCoins、足すときはAddCoinsを使います。退出済みなら失敗するので、呼ぶ側で扱いを決めます。

#### 既定値だけ保存する（未登録のときだけ）

```verse
# 断片: 上のサンプルの続き（同じファイルに足す）。SaveData は上で定義済み
# 未登録のときだけ既定値を保存する。既存のレコードは上書きしない
EnsureSave<public>(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    if (not SaveData[Player]):
        set SaveData[Player] = player_save{}
```

参加時の初期化で、既存のレコードを上書きしたくないときの形です。EnsureSaveは初期化専用で、書き込みの入口と同じく先頭でIsActiveを確認します。新しい書き込みの入口を増やすものではありません。

### 2. 参加時の初期化は2経路

初期化は、開始時の既存プレイヤーの走査と、途中参加のイベントの両方で行います（[PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)）。何度呼んでも同じになる冪等な作りにして、二重初期化を防ぎます。

### 3. 復元が終わるまで保存しない（復元ガード＋世代番号）

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 復元ガード。Restoring と Serials はセーブに書かない実行時の状態なので、component の var に置く
# （module スコープの weak_map を増やさない）
restore_guard_component<public> := class<final_super>(component):
    var Restoring:[player]logic = map{}
    var Serials:[player]int = map{}
    var JoinCancelables:[]cancelable = array{}

    # 誰が呼ぶか: OnSimulate が参加と退出を購読し、既存プレイヤーにも Restore を通し、最後に定期保存のループへ入る
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set JoinCancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded), Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)
            SaveLoop(Playspace)

    OnEndSimulation<override>():void =
        for (C : JoinCancelables):
            C.Cancel()
        set JoinCancelables = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{ Restore(Player) }

    # 退出: 連番を進めて進行中の復元を無効にし、Restoring を下ろす（下ろし忘れを残さない）
    OnPlayerRemoved(Player:player):void =
        if (NextSerial[Player], set Restoring[Player] = false) {}

    # 入退場のたびに連番を +1 する。失敗しうる map の set は if の条件の中に置く
    NextSerial(Player:player)<decides><transacts>:int =
        Old := if (Existing := Serials[Player]) then Existing else 0
        Serial := Old + 1
        set Serials[Player] = Serial
        Serial

    IsRestoring(Player:player)<transacts>:logic =
        if (Value := Restoring[Player]) then Value else false

    # 復元: 終わるまで保存を止める。途中で同じプレイヤーの次の入退場が来たら連番が変わるので、古い復元は何もしない
    Restore(Player:player)<suspends>:void =
        if (Serial := NextSerial[Player], set Restoring[Player] = true):
            GrantSavedItems(Player)
            if (CurrentSerial := Serials[Player], CurrentSerial = Serial):
                if (set Restoring[Player] = false) {}   # ここから定期保存を許可

    GrantSavedItems(Player:player)<suspends>:void =
        Sleep(0.1)   # ここでセーブからアイテムを再付与する

    # 定期保存: 復元中のプレイヤーは飛ばす
    SaveLoop(Playspace:fort_playspace)<suspends>:void =
        loop:
            Sleep(2.0)
            for (Player : Playspace.GetPlayers(), IsRestoring(Player) = false, Player.IsActive[]):
                Print("save")   # ここで保存の入口（AddCoins など）を呼ぶ
```

参加してから、アイテムの再付与などの復元が終わるまで、定期保存を止めるサンプルです。復元中に同じプレイヤーの次の入退場が来たら、プレイヤーごとの連番を進めます。古い復元は、連番が変わっていたら中断します。

退出のときは、OnPlayerRemovedでRestoringも下ろします。Restoringと連番は保存しない実行時の状態なので、`weak_map(player, …)`のpersistent varにせず、componentの`var`に置きます。この復元ガードは設計だけで、実機ではまだ確かめていません。

### 4. 書くタイミングと失われる範囲

2秒ごとのような定期保存にする場合は、最後の保存から退出までの変化は失われます。購入や報酬のような大事な変化は、その場で書いてください。

実際に、ストアの機能で渡したアイテムが、定期保存を待っている間に島を出ると消えていました。V-Bucksの消耗品は購入の時点で消費済みなので、お金だけが減ります。そこで、単品・セット・保留・コインの付与の経路を1つの関数に集め、渡した直後にその場で保存する形にしました。

復元待ちにタイムアウトを付けて、超えたらセッション中ずっと保存を止める作りは危険です。それ以降の購入がすべて消えるので、復元が終わるまで待ち続けます。手持ちとセーブの中身を比べる読み取り専用のMCPツールがあると、保存漏れを自動で確かめられます。

関連する値は、1回の更新でまとめて書いてください。例えば、コインの消費と解放は同じ更新に入れて、片方だけ成功する状態を作らないようにします。自動装備のような後の処理が失敗しても、購入は取り消しません。結果はenum（購入済み / 所持済み / 残高不足 / 保存失敗 / 購入済みだが装備失敗 …）で返して、UIに理由を出します。

### 5. セーブに書かないもの

V-Bucksで買ったものの所有は、Epicのentitlementが正です。セーブには書きません（[EntitlementsAndOffers](EntitlementsAndOffers.md)）。

セッション内だけの共有状態や変更通知のイベントは、`weak_map(session, …)`に置きます。UIや分析は、保存処理に依存せずにそのイベントを購読できます。

ゲーム内通貨をセーブ側で正として持ち、Fortniteのアイテム所持数と同期する場合は、どちらが正かを決めておきましょう。そのうえで、VerseからFortnite（付与数の設定）と、FortniteからVerse（変化の検知）の両方向を回します。

### 6. スキーマ変更のルール

フィールドの追加は、既定値付きなら既存のセーブもそのまま読めます。ただ、全フィールドをコピーするコンストラクタを使っている場合は、新しいフィールドのコピーを必ず足してください。漏れると、毎回既定値に戻ります。

フィールドの削除や型の変更は、既存のセーブが読めなくなるので、公開後は行わないでください。将来の移行に備えて、既定値付きのDataVersionを持ちます。既定値はリテラルにします。同じモジュールの定数を書いたら、Linkerの循環エラーになりました。

IDのenumは`<open><persistable>`にすると、後から値を追加できます。廃止した値は消さずに、「無効化リスト」で扱います。closedのpersistable enumは公開後に値を追加できないので、綴りの修正は公開前に済ませます。

entityやprefabはセーブに入れられません。文字列IDで保存して、復元のときにIDからprefabの対応表で引きます。

### 7. 安定したプレイヤーIDが必要なとき

Verseではプレイヤーの安定IDを取れません（v43.00の時点）。初回参加時にランダム文字列を作ってセーブに保存し、開発者向け機能の許可リストなどに使う例があります。なりすましに強い仕組みではありません。

### 8. 公開前のセーブの点検

公開後は保存の形を変えられないので、公開の前に次を確かめてください。

- moduleスコープの`weak_map(player, …)`そのものを、公開後に消さない。名前や型も変えず、足すだけにします（公式ドキュメント。上限6個に数えます）。
- 保存はclass1つにします（`weak_map(player, …)`の変数1個。上限6に余裕を残します）。
- 項目はすべて既定値付きで、足すだけで広げられるようにします。structは公開後にフィールドを足せないので、増えそうなものには使いません。値を足せないenumも同じです（6）。
- 見た目の所持やモード別のベストスコアのように種類が増えていくものは、文字列キーで持ちます。知らないキーは「無い」扱いです。
- DataVersionを持ちます（6）。
- 読み書きの入口は取得と書き込みの2つに絞り、書くときは全項目を写してから書きます（1・6）。EnsureSaveは初期化専用で、同じくIsActiveを確認します。
- 公開後は、項目の削除・改名・型の変更、キーの文字列の変更をしないでください。
- 入り直しての持ち越しは編集セッションでは確かめられないので、非公開版で確かめます。

## やってしまいがちな書き方

呼び出し元ごとにIsActiveを書くと、どこかで漏れます。参加直後すぐに定期保存を始めるのと、公開後にpersistableのフィールドを削除・改名するのも避けましょう。

## v43での変更

moduleスコープの`weak_map(player, クラス)`で作るpersistent varは、プロジェクト全体で6個までです。超えるとビルド時に3502の`Only 6 persistent vars allowed`が出ます。別のモジュールに4個ずつ置いても8個と数えられます。

intのようなクラス以外の値のweak_mapは、3個までです（3502で、classを使うよう促すメッセージが付きます）。v42まではリリースノート上「1モジュールあたり4個」でした。v43のノートの「1モジュール4 → 6」はモジュール単位と読めますが、実測ではプロジェクト全体で6個でした。

そのため、セーブは1つのpersistableクラスにまとめて、フィールドを足して広げるのが基本です。モジュールを分けても上限は増えないので、上限を避けるための分割はしません。上限に近い場合は、まとめることを検討してください（[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)の5と同じ方針）。

## 確認したこと
- ビルドで確認（v43.00）: persistent varの上限と、3502のエラー。
- 公式ドキュメントの内容: 保存の変数は公開後に消せず、足すだけであること。
- 片側だけ確認（v43.10、コードの確認とMCPの読み取り確認。実際のV-Bucks購入は見ていない）: 4の、定期保存を待つ間にアイテムが消える実例。
- 片側だけ確認（v43.10。コードの確認）: 8の公開前の点検。
- 型チェックのみ（v44.00）: 1と3のサンプル。
- 未検証: 3の復元ガードの実機での動き。

## 関連
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
