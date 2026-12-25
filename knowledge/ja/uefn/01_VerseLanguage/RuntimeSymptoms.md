# 実行時の症状から引く早見表

> 要約: ビルドは通るのに、値が変わらない、イベントが来ない、処理が止まる、ボタンが効かない、というときに、起きている症状から原因の候補と直し方を探せる一覧です。
> 対象: UEFN v44.10（行に版を書いたものは、その版での動き。ほかはv43.00〜v44.10）

## この表の使い方

ビルドで番号とエラー文が出ている場合は、[コンパイルエラー番号と回避策](CompileErrorCodes.md)で番号から探してください。このページは、ビルドが通った後の話です。

まず下の手順でどこまで動いているかを確かめて、それから近い症状の行を見てみましょう。同じ症状が続けて並んでいるときは、確かめやすい順です。

## どこまで動いているかの切り分け

思った通りに動かないときは、怪しい処理の前後に`Print`を挟みます。確かめたいのは、次の3つのどれなのかです。

| 状態 | ログの見え方 | 次に見る所 |
|---|---|---|
| 呼ばれていない | 処理の先頭の`Print`が出ない | サブスクライブ、イベントの送り先、componentやデバイスの配置 |
| 条件で外れている | 先頭は出て、条件の中の`Print`が出ない | 条件を1つずつ分けて、`else`にも`Print`を書く |
| ロールバックされている | 処理は通ったのに、後で読むと値が元のまま | `if`の条件や`not`の中で呼んでいる書き換え |

```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンが押された回数を数える。entityに付けて、Buttonに調べたいボタンを入れる
press_probe_component<public> := class<final_super>(component):
    @editable
    Button:button_device = button_device{}

    @editable
    NeededPresses:int = 3

    var Presses:int = 0
    var PressHandle:?cancelable = false

    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        set PressHandle = option{Button.InteractedWithEvent.Subscribe(OnPressed)}
        Print("[press_probe] サブスクライブした")

    OnEndSimulation<override>():void =
        if (Handle := PressHandle?):
            Handle.Cancel()
        set PressHandle = false
        (super:)OnEndSimulation()

    # 書き換えてから、しきい値に届いたかを返す
    AddPress()<transacts>:logic =
        set Presses += 1
        logic{Presses >= NeededPresses}

    OnPressed(Agent:agent):void =
        Print("[press_probe] 1 呼ばれた Presses={Presses}")
        if (Character := Agent.GetFortCharacter[], Character.IsActive[]):
            # 書き換えは条件の外で呼ぶ。ここで確定する
            Reached := AddPress()
            Print("[press_probe] 2 条件を通って書き換えた Presses={Presses}")
            if (Reached?):
                Print("[press_probe] 3 しきい値に届いた")
        else:
            Print("[press_probe] 条件で外れた: 動けるキャラクターが無い")
```

（型チェック済み・v44.10）

ボタンを押すたびに回数を数えるcomponentです。「サブスクライブした」が出て「1 呼ばれた」が出なければ、ボタンの設定か配置の問題です。「条件で外れた」が出れば、呼ばれてはいるけれど条件を通っていません。

「1」と「2」で`Presses`が1つ増えていれば、書き換えは確定しています。試しに`Reached`を使わず、`if (AddPress()?):`と条件の中で呼んでみてください。しきい値に届くまでは条件が失敗するので、`set`もロールバックされて`Presses`は0のままです。

外側の条件は、満たさなかったときに理由を出したいので、`else`を付けて分けています。`Reached?`の判定を中にネストしているのは、しきい値に届かなくても、数えた分を残したいためです。

ロールバックされた処理の`Print`には、ログで`(Rolling Back)`が付きます。これも手掛かりになります（[失敗コンテキストでのロールバック](FailableRollback.md)）。`Print`の先頭には、`[press_probe]`のような固定の文字を付けておくと、ログを絞りやすくなります（[04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)の2）。

## 症状ごとの原因と直し方

### 値や位置が変わらない・反映されない

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| 数えた値が増えない、動かした物が動かない | 書き換える関数を`if`の条件の中で呼び、条件が失敗してロールバックされた | 条件の外で呼んで、`if`では戻り値だけを判定します | [失敗コンテキストでのロールバック](FailableRollback.md)の1 |
| 成功が返るのに、位置や値が変わらない | `if (not X[])`の形で呼んだ。`not`の中は、成功してもロールバックされる | 条件の外で`logic{X[]}`に受けてから判定します | [失敗コンテキストでのロールバック](FailableRollback.md)の2 |
| 条件がいつも失敗して、`else`に進む | 型の違う値を`=`で比べた（`0 = 0.0`、optionの`Opt = 42`など） | 左右の型をそろえます。optionは`Opt? = 42`と書きます | [比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)の1 |
| 取り出した値を書き換えても、元が変わらない | struct・配列・map・タプルは、代入や引数でコピーされる | 共有したい状態はclassで持ちます | [値と参照・可変性・コンテナ](MutabilityAndContainers.md)の1 |
| プレイヤーを移したのに、すぐ後に見ると元の場所か途中にいる | 行き先が床から浮いている（`TeleportTo`でも`SetGlobalTransform`でも起きます） | 行き先を床の高さに合わせます。合わせられないときは、着地してから横だけもう一度移します | [04_Gameplay_Platform/TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md)の1 |
| `TeleportTo`は成功するのに、propが動かない | 物理を有効にした`creative_prop`に使った（v43.10） | `SetGlobalTransform`に替えて、前後の位置をログで確かめます | [04_Gameplay_Platform/PhysicsPropControl](../04_Gameplay_Platform/PhysicsPropControl.md)の3 |
| `SetLinearVelocity`で速度を入れても飛ばない | 物理が無効になっている。または、m/秒の単位にcm/秒のつもりの値を渡した | 物理を有効にして、m/秒の値を渡します | [Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)の3 |
| 実行時に出したプレハブを動かすと、見た目だけ元の場所に残る | ルートのcomponentの`OnBeginSimulation`で動かした（v43.00） | `OnSimulate`の`Sleep(0.0)`の後に動かします | [02_SceneGraphDesign/ComponentLifecycle](../02_SceneGraphDesign/ComponentLifecycle.md)の2 |
| playerにcomponentや子entityを足しても、何も起きない | playerのentityには付かず、エラーも出ない（v44.10） | キャラクターのentity（`GetFortCharacter[].GetEntity[]`）に足します | [02_SceneGraphDesign/PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md) |

### イベントが来ない・二重に来る

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| `Signal`したのに、待っている側が再開しない | その瞬間に誰も`Await`していない。後から`Await`しても、前の`Signal`は受け取れない | 状態を変数に記録してから`Signal`し、再開した側は状態を読みます | [eventとtaskの意味](EventAndTaskSemantics.md)の1 |
| `scene_event`を送ったのに、相手に届かない | 相手が兄弟のentityにいる。`SendUp`は祖先、`SendDown`は子孫にだけ届く | 共通の親を通すか、SimulationEntityから`SendDown`します | [02_SceneGraphDesign/SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)の1 |
| `scene_event`が、受け手によって届いたり届かなかったりする | 途中のcomponentの`OnReceive`が`true`を返し、次のentityへ進まない | 全員に配るイベントでは`false`を返します | [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)の2 |
| サブスクライブしたはずのハンドラが、一度も呼ばれない | 失敗した条件の中で`Subscribe`した。サブスクライブも無かったことになる | サブスクライブと`cancelable`の保存は、失敗コンテキストの外で行います | [Subscribeのcancelable管理](SubscriptionLifecycle.md)の5 |
| ラウンドを重ねると、処理が二重・三重に動く | `Subscribe`の戻り値を捨てていて、前のラウンドのサブスクライブが残っている | `cancelable`を持っておき、終了時にまとめて解除します | [Subscribeのcancelable管理](SubscriptionLifecycle.md)の1 |
| 1回しゃがむ・1回押すだけで、2回動く | `CrouchedEvent`は立ち上がったとき、`TriggerActivationEvent`は離したときにも届く | しゃがみは`Payload(1)?`で絞り、押した瞬間は`BeginDetectEvent`で受けます | [Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)の1 |

### 処理が止まる・終わらない・消えずに残る

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| `race`を使ったら、始まってすぐ終わる | 待つはずの関数が、キャラクターの取得失敗などで待たずに終わった | キャラクターなどが取れないときは`Sleep(Inf)`で待たせます | [race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)の1 |
| 完了を待つ処理が、ずっと止まったままになる | 撃破や強制移動でUIが消え、完了イベントが送られていない | どの終わり方でも通知を出すか、タイムアウトを付けます | [eventとtaskの意味](EventAndTaskSemantics.md)の6 |
| 「3秒後に閉じる」が、次に開いた表示まで閉じる | 前に`spawn`した遅延処理が残っている | 世代番号を進めて、待ち終わったときに同じ番号の場合だけ実行します | [spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)の1 |
| 表示やフラグが戻らずに残る | 離脱や中断で抜けたときに、後片付けを通っていない | 開始した直後に`defer`を書いてから、`race`で待ちます | [deferによる後片付けの一元化](DeferCleanup.md)の1 |
| `defer`を書いたのに、後片付けが実行されない | Verse VMを使わないセッションで、`defer`と同じ関数の`race`・`sync`・`rush`を待つ間に止められた（v44.10） | `race`を別の関数に出して、`defer`を書いた関数から呼びます | [deferによる後片付けの一元化](DeferCleanup.md)の4 |
| 保存や送信の処理が、途中で消える | `branch`で始めた。呼び出し元のタスクが終わるとキャンセルされる。「Verse VMを使用」がオフのセッションでは、`branch`を書いた関数が終わった時点で止まる（v44.10） | 最後までやり切る処理は`spawn`で始めます | [並行処理の規則](ConcurrencyRules.md)の5 |
| 島のVerse全体が止まる | 待機も`break`も無い`loop`、待機が`if`の片方にしか無い`loop`、自分を呼ぶ再帰、`scene_event`の循環など | 当てはまる形をスクリプトで一覧にしてから読みます | [制御構文の落とし穴](ControlFlowPitfalls.md)の8 |

### 画面とボタン

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| ボタンを押しても、Verseに届かない | 大文字小文字だけ違うイベント名（`OKEvent`と`OkEvent`など）が、別のWBPにある | digestのイベント名を大文字小文字を無視して検索し、片方を改名します | [03_UI_Presentation/UMGHitTestAndLayout](../03_UI_Presentation/UMGHitTestAndLayout.md)の8 |
| ボタンを押しても、Verseに届かない | 枠や背景の画像がボタンより手前にあり、クリックを奪っている | ボタンの`zOrder`を上げるか、画像をHitTestInvisibleにします | [03_UI_Presentation/UMGHitTestAndLayout](../03_UI_Presentation/UMGHitTestAndLayout.md)の1 |
| ゲームパッドだけ、決定が効かない | WBPにデフォルトのフォーカスが無い。または、`SetFocus`の時点でボタンが非表示 | クラスデフォルト値でフォーカス先を決め、表示してから`SetFocus`します | [03_UI_Presentation/GamepadFocusNavigation](../03_UI_Presentation/GamepadFocusNavigation.md)の6 |
| UMGのアニメが再生されない | Conditionが`Equal 1`のような一致条件なのに、合図の値を増やし続けている | 「More Than 0」にするか、合図を1と2の交互にします | [03_UI_Presentation/UMGAnimationTrigger](../03_UI_Presentation/UMGAnimationTrigger.md)の1 |
| UMGのアニメが再生されない | `AddWidget`の直後に値を変えて、初期値として扱われた | 0.1秒ほど待ってから値を書きます | [03_UI_Presentation/UMGAnimationTrigger](../03_UI_Presentation/UMGAnimationTrigger.md)の2 |
| コインや進行度の表示が、実際の値とずれる | 通知に載った値をそのまま表示していて、途中の通知を落とした | 通知は合図として使い、待つ直前に元の値を読み直します | [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)の1 |
| 隠したはずのHUDが、表示されたままになる | 同じフレームで、別の処理がHUDを戻している | `Sleep(0.0)`で1フレーム待ち、まだ対象かを確かめてから隠します | [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)の3 |
| 隠したはずのHUDが、後から勝手に戻る | 別の機能が、リスポーンなどの全体通知で全員のHUDを戻している | 隠した人を記録して、自分が隠した人だけを戻します | [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)の2 |
| 画面を閉じた後も、EscやEが効かない | `MenuNavigationMapping`を付けたままにしている（v43.10） | 使う画面の数を数えて、0になったら外します | [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の5 |

### 当たり判定と範囲

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| 範囲に入っても、`EntityEnteredEvent`が来ない | `Queryable`がfalse、または取り込んだメッシュに単純コリジョンが無い。v43.00では`Collidable`がfalseでも来ない | `Queryable`をtrueにして、メッシュに箱の単純コリジョンを付けます | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)の2 |
| 範囲に入っても、`EntityEnteredEvent`が来ない | スポナーが範囲の中にあり、最初から中にいた | ラウンド開始やリスポーンの後に、位置で中にいるかを確かめます | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)の9 |
| 検知用の範囲に入った人が、押し出される | 標準のcubeを範囲に使っている（v44.10） | コリジョンプロファイルがOverlap（重なりの検知だけ）のメッシュを使います | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) |
| `Collidable`をfalseにしたのに、人がぶつかる | 人が止まるかどうかは`Queryable`で決まる（v44.10） | `Queryable`をfalseにします。入退場の検知も止まります | [02_SceneGraphDesign/MeshCollision](../02_SceneGraphDesign/MeshCollision.md) |
| `collision_box`を置いたのに、人がすり抜ける | `collision_box`は、当たり判定を調べる関数に渡すための形で、壁にはならない（v44.10） | meshで壁を作り、`Visible`をfalseにします | [02_SceneGraphDesign/MeshCollision](../02_SceneGraphDesign/MeshCollision.md) |
| インタラクトできるはずの物が反応しない | v43.12以前で、ゲーム開始前に`interactable_component`をDisableした | 有効のまま置いて`CanInteract`で止めるか、v44.00以降で動かします | [02_SceneGraphDesign/InteractableComponentFixes](../02_SceneGraphDesign/InteractableComponentFixes.md)の2 |

### カメラ・音・演出

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| アニメを再生すると、すぐErrorになる | `PlayCount`に-1を渡した | 1000のような大きい有限の値を渡し、要らなくなったら`Stop()`します | [03_UI_Presentation/CharacterAnimationPlayback](../03_UI_Presentation/CharacterAnimationPlayback.md)の1 |
| 足したカメラを外せない | `AddCamera`が返す`cancelable`を捨てた | プレイヤーごとに持っておき、切り替えや退出で`Cancel()`します | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)の1 |
| 引数なしの`Play()`で、シーケンスが流れない | デバイスの再生対象がEveryone以外になっている | `Play(Agent)`で見せる相手を渡します | [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)の1 |
| ミキサーを掛け直しても、前の音量のまま | 同じフレームで`DeactivateMix()`と`ActivateMix()`を呼んだ | 間を約0.2秒空けます | [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の4 |
| マテリアルの値を変えても、propの見た目が変わらない | 同じインスタンスの値を書き換えて`SetMaterial`し直した（v43.10） | 値が変わるたびに、新しいインスタンスを作って当てます | [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)の7 |
| 1回だけのエフェクトが、2回出る | `AutoPlay`がオンのまま、シーンに足した後で親や原点を付け替えた | `AutoPlay`を切り、位置が決まってから`Play()`を1回呼びます | [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)の10 |

### 参加・退出・復帰

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| 一部の人だけ、参加時の処理が動かない | `GetPlayers()`の処理と`PlayerAddedEvent`のサブスクライブの間に、`Sleep`などの待ちがある | 2つの間に待ちを挟まず続けて書き、登録済みの人は飛ばします | [04_Gameplay_Platform/PlayerJoinAndRoundLifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)の2 |
| 参加した人に、BGMやHUDが出ない | キャラクターがまだ無いうちに、1回だけ処理した | 初回スポーンの後に、もう一度掛け直します | [04_Gameplay_Platform/PlayerJoinAndRoundLifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)の7 |
| リスポーンしたら、付けた物が消えた | キャラクターのentityが別の物に替わった（v44.10） | 復帰のたびに、今のentityへ付け直します | [02_SceneGraphDesign/PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md) |
| 撃破されて観戦中の人を、`TeleportTo`で戻せない | 観戦中は`fort_character`を持っていない | `Agent.Respawn`を使います | [04_Gameplay_Platform/EliminationRespawnAndEndCondition](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)の4 |
| 開始してすぐ、ゲームオーバーになる | クラス変更や`Respawn`が、撃破の通知として届いている | リスポーンを起こす側でフラグを立て、フラグが立っていない通知だけを撃破にします | [04_Gameplay_Platform/EliminationRespawnAndEndCondition](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)の8 |
| テストプレイヤーにだけ、処理が動かない | `player`にキャストできず、`GetPlayers()`にも入らない | `GetParticipants()`で取り、`agent`で受けます | [04_Gameplay_Platform/PlayerStateAndZoneMembership](../04_Gameplay_Platform/PlayerStateAndZoneMembership.md)の6 |

### アイテムとデバイス

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| 配ったアイテムが、ラウンドの開始で消える | 持ち物がラウンドの開始でリセットされる前に配った | `SubscribeRoundStarted`に渡した関数の中で配ります | [04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)の14 |
| Verseから呼んでも、仕掛けが反応しない | ゲームが始まった直後（componentの`OnBeginSimulation`や`OnSimulate`の先頭）に呼んでいて、デバイスの準備が終わっていない | `SubscribeRoundStarted`に渡した関数の中で呼びます | [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)の0 |
| スクリプトやMCPで書いたデバイスの設定が効かない | 値は入っているのに、対になる`_Override`がfalse | `SetClassicDeviceOption`で書き、`_Override`も確かめます | [04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md)の1 |
| 合図だけで動かすトリガーが、勝手に動く | 「プレイヤーによる起動」などがデフォルトでオンなので、踏んだ人にも反応する | プレイヤー・乗り物・水による起動を、3つともオフにします | [04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md)の5 |

### セッションとセーブ

| 症状 | 原因の候補 | 直し方の入口 | 詳細 |
|---|---|---|---|
| ビルドは通るのに、セッションが始まらない | 必須の`@editable`に値が入っていない。0に見える欄も未設定のことがある | 値を入れます。0にしたいときも、別の値を入れてから0に戻します | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.1 |
| ビルドは通るのに、セッションが始まらない | 使えない入力アクションやクラスを参照している（Disallowed reference） | ログの`LogValkyrieValidation: Error`で場所を探し、参照を外します | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| 変えたアセットが、セッションに出てこない | Verseだけの反映（Push）をした | アセット込みのPush Changesをします | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の4 |
| 保存したら、entityのVerse componentが全部消えた | ビルドが通らない状態でレベルを保存した | 保存はビルドが通ってからにします。消えた分はAutosavesから戻します | [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)の1 |
| 入り直すと、手持ちが空になっている | 参加直後の復元が終わる前に、定期保存が空の状態で上書きした | 復元が終わるまで、定期保存を止めます | [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)の6 |
| 抜けた人のセーブを書こうとすると、エラーになる | 退出した後は、セーブに書き込めない | 保存する関数の先頭で`Player.IsActive[]`を確かめます | [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)の1 |
| 更新したら、今までのセーブが読めない | 公開した後に、保存するクラスのフィールドを消したか、改名した。v44.10からは、読み込みに失敗すると参加も失敗する | 公開後は消さずに、デフォルト値付きのフィールドを足すだけにします | [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)の5 |

## やってしまいがちな調べ方

ビルドのエラーが0件なので動くはず、と考えるのは避けましょう。配置やタグ、設定の漏れは、ビルドでは見つかりません。

失敗したときだけ`Print`を出す作りも、原因を絞りにくくなります。うまくいった段階も出しておくと、どこで止まったかが分かります。

## 関連
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
- [失敗コンテキストでのロールバック](FailableRollback.md)
- [eventとtaskの意味](EventAndTaskSemantics.md)
- [Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)
- [04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
- [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)
- [05_Tooling_AIWorkflow/ErrorLogIndex](../05_Tooling_AIWorkflow/ErrorLogIndex.md)
