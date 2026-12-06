# セーブデータの運用設計（いつ読む・書く・復元する）

> 要約: 永続データを参加時にどう初期化・復元し、いつ書き、退出時に何が失われるか、スキーマ変更をどう扱うか。Verse の型制約や weak_map の書き方そのものは [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md) などを参照。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 退出済みプレイヤーをキーにセーブを読み書きするとランタイムエラーになる。退出後はセーブに書けない。
- 参加直後はインベントリが空なので、復元前に定期保存が走ると「空の手持ち」でセーブを上書きする。
- 参加通知がラウンド開始で既存プレイヤーにも再送される設計では、初期化や付与が二重に走る。
- persistable のフィールド削除・enum 値の削除は既存セーブを壊す。

## 解決策

### 1. 入口を 1 つにし、アクティブ確認を中で行う
- セーブに触るのは「取得」と「書き込み」の 2 つの `<decides><transacts>` 関数だけにし、先頭で `Player.IsActive[]` を確認する。呼び出し側に失敗時の扱いを強制できる。
- 公開する便利関数（コイン数の取得など）は、失敗時の値（0 / false / 空 / 失敗 enum）を中で決める。
- 未登録のときだけ既定値を保存し、既存レコードは上書きしない。
- アクセスのたびに `Player.IsActive[]` を確かめる。取得・書き込みのどちらの入口でも毎回行い、呼び出し側が確認済みと思い込んで省かない。
- module スコープの `weak_map(player, …)`（persistent var）は、公開後に消せない・型を変えられない（足すだけ。公式ドキュメント）。下のサンプルの `SaveData` もその 1 つ。

#### 取得する・加算する（型チェック済み・v44.00）
呼び出し側は、ボタンの押下（購入完了などの代わり）から報酬を足す形。「取得だけ」は `GetCoins`、「足す」は `AddCoins`。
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
    @editable var RewardButton<public>:?button_device = false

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

#### 既定値だけ保存する（未登録のときだけ）
既存のレコードを上書きしたくないとき（参加時の初期化など）。`EnsureSave` は参加時の初期化専用で、書き込みの入口と同じく先頭で `IsActive` を確認する（新しい書き込みの入口を増やすものではない）。
```verse
# 断片: 上のサンプルの続き（同じファイルに足す）。SaveData は上で定義済み
# 未登録のときだけ既定値を保存する。既存のレコードは上書きしない
EnsureSave<public>(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    if (not SaveData[Player]):
        set SaveData[Player] = player_save{}
```

### 2. 参加時の初期化は 2 経路
- 「開始時の既存プレイヤー走査」と「途中参加イベント」の両方で初期化する（→ [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)）。冪等にして二重初期化を防ぐ。

### 3. 復元が終わるまで保存しない（復元ガード＋世代番号）
- 参加 → 復元（アイテム再付与など）が終わるまで定期保存を止める。
- 復元中に同じプレイヤーの次の入退場が来たら、プレイヤーごとの連番を進め、古い復元処理は連番が変わっていたら中断する。退出のときは `Restoring` も下ろす（サンプルの `OnPlayerRemoved`）。
- 未検証: この復元ガードは設計のみで、実機では確かめていない。

完全なサンプル（型チェック済み・v44.00）。`Restoring` と連番は保存しない実行時の状態なので、`weak_map(player, …)` の persistent var にせず component の `var` に置く。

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
            for (Player : Playspace.GetPlayers()):
                if (IsRestoring(Player) = false, Player.IsActive[]):
                    Print("save")   # ここで保存の入口（AddCoins など）を呼ぶ
```

### 4. 書くタイミングと失われる範囲
- 定期保存（例: 2 秒ごと）にする場合、最後の保存から退出までの変化は失われる前提で設計する。重要な変化（購入・報酬）はその場で書く。
  - 実例（片側だけ確認（v43.10、コードの確認と MCP の読み取り確認。実際の V-Bucks 購入は見ていない））: ストアの機能で渡したアイテムが定期保存を待っている間に島を出ると消えていた。V-Bucks の消耗品は購入時点で消費済みなので、お金だけ減る。付与の経路（単品・セット・保留・コイン）を 1 つの関数に集め、**渡した直後にその場で保存する**。
  - 復元待ちにタイムアウトを付け、タイムアウトしたらセッション中ずっと保存を止める作りは危険（それ以降の購入がすべて消える）。復元が終わるまで待ち続ける。
  - 手持ちとセーブの中身を比べる読み取り専用の MCP ツールを用意すると、保存漏れを自動で確かめられる。
- 関連する値は 1 回の更新でまとめて書く（例: コイン消費と解放を同じ更新に入れる）。片方だけ成功する状態を作らない。後段（自動装備など）が失敗しても購入は取り消さず、結果を enum（購入済み / 所持済み / 残高不足 / 保存失敗 / 購入済みだが装備失敗 …）で返して UI に理由を出す。

### 5. セーブに書かないもの
- V-Bucks で買ったものの所有は Epic の entitlement を正とし、セーブには書かない（→ [EntitlementsAndOffers](EntitlementsAndOffers.md)）。
- セッション内だけの共有状態・変更通知イベントは `weak_map(session, …)` に置く。UI や分析は保存処理に依存せずにそのイベントを購読できる。
- ゲーム内通貨をセーブ側で正として持ち、Fortnite のアイテム所持数と同期する場合は、Verse → Fortnite（付与数の設定）と Fortnite → Verse（変化の検知）の両方向を回し、どちらが正かを決めておく。

### 6. スキーマ変更のルール
- フィールドの追加は既定値付きなら既存セーブもそのまま読める。全フィールドをコピーするコンストラクタを使っている場合は、新フィールドのコピーを必ず足す（漏れると毎回既定値に戻る）。
- フィールドの削除・型変更は既存セーブから読めなくなる。公開後は行わない。将来の移行に備えて既定値付きの `DataVersion` を持つ（既定値はリテラルにする。同じモジュールの定数を書くと Linker の循環エラーになった）。
- ID の enum は `<open><persistable>` にして後から値を追加できるようにし、廃止した値は消さず「無効化リスト」で扱う。closed の persistable enum は公開後に値を追加できない。綴りの修正は公開前に済ませる。
- entity / prefab はセーブに入れられないので、文字列 ID で保存し、復元時に ID → prefab の対応表から引く。

### 7. 安定したプレイヤー ID が必要なとき
- Verse ではプレイヤーの安定 ID を取れない（v43.00 時点）。初回参加時にランダム文字列を生成してセーブに保存し、開発者向け機能の許可リストなどに使う例がある（なりすましに強い仕組みではない）。

### 8. 公開前のセーブの点検（片側だけ確認（v43.10。コードの確認））
公開後は保存の形を変えられないので、公開の前に次を確かめる。
- 保存の変数（module スコープの `weak_map(player, …)`）そのものを、公開後に消さない・名前や型を変えない。足すだけにする（公式ドキュメント。上限 6 個に数える）。
- 保存は class 1 つ（`weak_map(player, …)` の変数 1 個。上限 6 に余裕を残す）。
- 項目はすべて既定値付きで、足すだけで広げられる。struct は公開後にフィールドを足せないので、あとで増えそうなものには使わない。値を足せない enum も同じ（6）。
- 種類が増えていくもの（見た目の所持、モード別のベストスコアなど）は文字列キーで持ち、知らないキーは「無い」扱いにする。
- `DataVersion` を持つ（6）。
- 読み書きの入口を 2 つ（取得と書き込み）に絞り、書くときは全項目を写してから書く（1・6）。`EnsureSave` は参加時の初期化専用で、`IsActive` を同じく確認する。
- 公開後は項目の削除・改名・型の変更、キーの文字列の変更をしない。
- 入り直しての持ち越しは編集セッションでは確かめられないので、非公開版で確かめる。

## アンチパターン
- 呼び出し元ごとに `IsActive` を書く（漏れる）。
- 参加直後すぐに定期保存を開始する。
- 公開後に persistable フィールドを削除・改名する。

## v43 での変更
- persistent var（module スコープの `weak_map(player, クラス)`）は **プロジェクト全体で 6 個まで**。超えるとビルド時に 3502 `Only 6 persistent vars allowed`。別モジュールに 4 個ずつ置いても 8 個と数えられ、モジュール単位ではない。クラス以外の値（int など）の weak_map は 3 個まで（3502、class を使うよう促すメッセージ付き）。ビルドで確認（v43.00）。v42 まではリリースノート上「1 モジュールあたり 4 個」で、v43 のノートの「1 モジュール 4 → 6」はモジュール単位と読めるが、実測ではプロジェクト全体で 6 個だった。
- 帰結: セーブは 1 つの persistable クラスにまとめ、フィールドを足して拡張するのを基本にする。モジュールを分けても上限は増えないので、「上限回避のための分割」はしない。上限に近いなら統合を検討する（[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md) の 5 と同じ方針）。

## 関連
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
