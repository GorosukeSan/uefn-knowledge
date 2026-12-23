# 従来デバイスの動きのメモ（デバイス別）

> 要約: ビーコンや投票、ストーム、ヒーローデバイスなどを初めて使うと、置いただけでは何も起きなかったりします。設定の意味とつまずく点をまとめます。
> 対象: UEFN v44.00 ／ 確かさ: 未検証（名前・型は digest の宣言。設定画面の項目と動きは、「確認したこと」に無い所も v44.00 では確かめていない）

設定の組み合わせで初めて意味が出る項目や、置いただけでは何も起きないデバイスは、説明文だけだと分かりにくいです。1〜4の設定画面の項目や動きは、v44.00ではまだ確認していません。使うときに実機で確かめてください。

## デバイスごとのメモ

### 1. 表示・見え方

ビーコン（`beacon_device`）の「味方チーム」は、どのチームの物かを決めます。「チームの視認性」は、誰に見せるかを決める別の設定です。既定は中立と全員なので、片方だけ変えても差が出にくいです。

チーム1だけに見せるなら、味方チーム = 1と視認性 = 味方を組にしてあげます。味方チームを中立のまま、視認性だけを変えないようにしましょう。プレイヤーごとの出し分けは`AddToShowList` / `RemoveFromShowList`を使います。`Enable` / `Disable`は全員に効きます。

特定のチームだけに見えて、そのチームだけがぶつかる物を作りたい場合もあります。見た目は、コレクティブオブジェクト（`collectible_object_device`）の表示チームで絞ります。当たり判定はバリア（`barrier_device`）を重ねて、通してよいチームを無視に入れます。

3チーム以上で、設定だけでは指定しきれないときは、`AddToIgnoreList(Agent)`で足してください。ただし、無視リストは弾には効きません。

デイシーケンス（`day_sequence_device`）は、時刻（`DayNightCycleTime`、0.0〜24.0）・霧・太陽などをVerseから変えられます。Verseで入れた値は全員に効き、ラウンドが終わると詳細パネルの値へ戻ります。スポーンした時点の見た目は詳細パネルで決めて、Verseの変更は`OnBegin`で当てます。

時刻の値が使われるのは、`DayNightCycleMode`が`FixedTime` / `StartAtSpecifiedTime` / `LocalFixedTime`のときだけです。

進行度でメッシュを変える`progress_based_mesh_device`は、`CurrentProgress`を直接書くか、`ProgressState`と`ProgressRate` / `RegressRate`で自動で動かします。マテリアルに`FillAmount`というパラメータを作っておくと、進行度が0〜1で入ります。

指定するマテリアルの番号がメッシュに無いと、効きません。番号が分からなければ0、使わないなら-1です。

### 2. 操作・選択

条件付きボタン（`conditional_button_device`）は、持っているアイテムで分岐できるので、ショップや納品に使えます。必要な数は`SetItemCountRequired`、判定は`HasAllItems[]`です。

アイテムスポナーと条件付きボタンに同じアイテムバリアントGUIDを入れると、「そのスポナーから出た物」だけを受け付けます。同じ種類のアイテムでも区別できるというわけです。GUIDは、設定の下矢印の「作成する」で作って、もう片方へ貼ってあげます。

スイッチの「相互排他的」は、同じ番号のスイッチが同時に1つしかオンにならない設定です。ほかを切る信号を、全部つなぐ必要はありません。

投票（`vote_group_device` / `vote_option_device`）が持っているのは、票の集計だけです。画面・音・演出は付いていないので、自分で用意します。`BeginVote()`を呼ぶまで、投票は失敗します。集計されるのは、グループのIDが同じ選択肢だけです。同数1位は`VoteTiedEvent`、選択肢ごとの勝ちは`WinVoteEvent`で受けます。

会話（`conversation_device`）は、コンテンツブラウザで会話バンクを作って、デバイスに入れます。グラフはDefault Entry Pointから始めて、最初のノードはSpeechにします。

同時に話せる人数は既定で1人なので、多人数の島では上限を上げてください。Conversation Eventノードの番号は、Verseでは`OnConversationEvent`（agentと番号）で受けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンで投票を始めて、勝った選択肢と同数 1 位を受け取る
map_vote_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    # グループと同じ ID を付けた選択肢
    @editable
    ForestOption:vote_option_device = vote_option_device{}

    @editable
    DesertOption:vote_option_device = vote_option_device{}

    OnBegin<override>()<suspends>:void =
        StartSubscription := StartButton.InteractedWithEvent.Subscribe(OnStartPressed)
        ForestSubscription := ForestOption.WinVoteEvent.Subscribe(OnForestWin)
        DesertSubscription := DesertOption.WinVoteEvent.Subscribe(OnDesertWin)
        TieSubscription := VoteGroup.VoteTiedEvent.Subscribe(OnTied)
        defer:
            StartSubscription.Cancel()
            ForestSubscription.Cancel()
            DesertSubscription.Cancel()
            TieSubscription.Cancel()
        Sleep(Inf)

    OnStartPressed(Agent:agent):void =
        # BeginVote() を呼ぶまで投票は失敗する
        VoteGroup.BeginVote()

    OnForestWin(MaybeAgent:?agent):void =
        Print("森に決定")

    OnDesertWin(MaybeAgent:?agent):void =
        Print("砂漠に決定")

    OnTied():void =
        Print("同数。もう一度投票")
```

投票グループは`BeginVote()`を呼んで初めて票を受け付けます。勝ちは選択肢の`WinVoteEvent`、同数1位はグループの`VoteTiedEvent`に分かれて届きます。画面や演出は、このハンドラの中で自分で足してください。

### 3. 数値・進行

統計データ（`stat_creator_device`）は、値が最大値に届くとレベルが1上がり、値が0に戻ります。これは最大レベルに達していない間の話です。ポイント倍率は、次のレベルの最大値を何倍にするかで、2.0なら倍ずつになります。カウンターの表示は、既定で「現在の値 / 比較値」です。

セーブポイントの「チェックポイントを保存」をオンにすると、データを読み込んだときに最後のチェックポイントへ移ります。復元の位置が大事な場合は、実機で入り直して確かめてください。

### 4. 場・物理

ストームの中心を動かしたい、複数の嵐を置きたいという場合は、`basic_storm_controller_device`を使います。動いている嵐の中心は、`TeleportTo`だけでは変わりません。`TeleportTo` → `DestroyStorm()` → `GenerateStorm()`と作り直してあげます。

ニトロリングは、詳細（Advanced）の威力にマイナスも入ります。入る向きで分けると、一方通行の輪が作れます。セッション中に電話のツールで動かすと、この値が既定に戻るので、動かした後は見直してください。

運搬アイテム（`carryable_spawner_device`）の`ExplodeEvent`は、爆発させた人（または最後に持っていた人）と、巻き込まれたagentの配列を返します。着弾した場所は、イベントの中で`CarryableObjectTransform`（`?transform`）から取ります。

ワールドに無いときはfalseなので、必ず中身を確かめてください。爆発の瞬間に値が残っているかは、まだ確認していません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 嵐の中心を、ボタンを押した人の位置へ作り直す
storm_recenter_device := class(creative_device):
    @editable
    Storm:basic_storm_controller_device = basic_storm_controller_device{}

    @editable
    MoveButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        MoveSubscription := MoveButton.InteractedWithEvent.Subscribe(OnMovePressed)
        defer:
            MoveSubscription.Cancel()
        Sleep(Inf)

    OnMovePressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Recenter(Character.GetTransform().Translation)

    # 動いている嵐は TeleportTo だけでは中心が変わらないので、作り直す
    Recenter(Center:vector3):void =
        if (Storm.TeleportTo[Center, IdentityRotation()]):
            Storm.DestroyStorm()
            Storm.GenerateStorm()
```

節4の作り直しを、そのまま関数にした例です。`TeleportTo`が成功したときだけ、`DestroyStorm()`と`GenerateStorm()`を続けて呼びます。`GenerateStorm`を使うので、装置の「ゲーム開始時にストームを生成」はNoにしてください。

### 5. ヒーローデバイス（Hero device。公式ドキュメント、2026-12-17に確認）

ヒーローデバイスは、v44.10時点でStar Warsの島でしか動きません。プレイヤーを特定のキャラクターに変身させて、固定の装備と、体力・シールド・移動の補正を与えます。

装備は調整できず、プレイヤーは捨てられません。同じキャラクターに同時に変身できるのは1人だけです（別のキャラクターのデバイスなら同時に使えます）。全員、スタミナは無限で、シールドは5秒ごとに10回復します。

| 設定 | 内容 |
|---|---|
| `Replace Existing Transformation` | 置き換えない / 常に / 優先度が低いときだけ / 同じか低いときだけ |
| `Transformation Priority` | 大きいほど優先 |
| `*Scaler` | 体力・シールド・移動速度の調整（0.0〜10.0、1.0が100%） |

対象はチームとクラスで絞れて、反転もできます。

Disguiseデバイスは、見た目だけを変えます。全員の見た目をDisguiseで揃えてから、選ばれた人だけをヒーローにする組み合わせが、公式の例です。使えるキャラクターは、Darth Vader / The Mandalorian / Rey Skywalker / Chewbacca / Emperor Palpatine / Leia Organaです。

### 6. チェストと弾薬のギャラリー（公式ドキュメント、2026-12-17に確認）

ギャラリーを選ぶと、各種のチェストがまとめて置かれます。同じチェストでも中身は毎回ランダムで、複製しても同じ中身にはなりません。要る物だけ残して消しましょう。電話のツールでは、複製は左クリックのドラッグ、移動は右クリックのドラッグ、削除はXです。

| チェスト | 中身の傾向 |
|---|---|
| Ammo Case | 弾・Med Kit・シールド |
| Big Ammo Case | 資源・弾・シールド・包帯・ランダム品質の武器 |
| CoolerとProduce Box | 食べ物 |
| Elemental Chest | 高ランクの武器と消費物 |
| God Power Faction | オリンポスか冥界の武器と回復（置くと50%ずつで見た目が決まり、中身は同じ） |
| Heist Bag | アンコモン／レアの武器・アイテム2つ・強盗用の道具 |
| Wooden Chest | 資源・包帯・手榴弾・小シールド・アンコモン武器 |
| Treasure Chest | 資源・ランチパッド・シールド・レジェンダリー／エピックの武器 |
| Oathbound Chest | 資源・専用の武器・回復・投げ物 |

ランクのレベルを割り当てられるのは、Hero Chestだけです。Hero Chestは、開けられるかを伝える自作のメッセージと、位置を知らせるビーコンも持っています。

持ち物を捨てるときは、Tabで開いて、右クリックのドラッグかXです。捨てた物は地面に残り、消えません。島の境界の外へ出ると、持ち物がすべて消えます。Star Wars用のチェストは同じ動きで、見た目だけが違います（[BrandIslands](BrandIslands.md)）。

## 確認したこと
- digestの宣言（v44.00）: デバイスや関数の名前と型、無視リストが弾に効かないこと、デイシーケンス・進行度・投票・会話イベント・条件付きボタン・統計データ・運搬アイテムの説明。
- 公式ドキュメント（2026-12-17に確認）: 5と6の内容。
- 未検証: 設定画面の項目と動きは、v44.00では確かめていません。ビーコン、チーム限定で見せる作り方、マテリアルの番号、GUID、相互排他スイッチ、会話、カウンター表示、セーブポイント、ストームの作り直し、ニトロリングが含まれます。爆発の瞬間に`CarryableObjectTransform`の値が残っているかも未検証です。

## 関連
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)（設定が効かない・書き込みの副作用）
- [DeviceEventBindingPatterns](DeviceEventBindingPatterns.md)（信号のつなぎ方）
- 公式ドキュメント（2026-12-17に確認）: [Hero device](https://dev.epicgames.com/documentation/fortnite/using-hero-devices-in-fortnite)、[チェストと弾薬のギャラリー](https://dev.epicgames.com/documentation/fortnite/using-chest-and-ammo-gallery-devices-in-fortnite-creative)
