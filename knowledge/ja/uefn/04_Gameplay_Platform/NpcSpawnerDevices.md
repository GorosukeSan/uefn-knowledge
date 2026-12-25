# NPC スポナーと NPC の制御

> 要約: `SpawnAt`した直後のNPCのBehaviorが取れない、ガード用の`Attack`が何も起こらない、NPCがどこまでも歩いていく、というときの初期化と移動・攻撃APIの使い方を紹介します。
> 対象: UEFN v44.10

## つまずきやすい所

`SpawnAt`の直後は、`GetNPCBehavior[]`やCharacterを取得できないことがあります。`Sleep(0.0)`を1回挟むだけでは足りません。撃破した後もBehaviorを取得できないことがあります。

`guard_actions_component`はガード種のNPC専用です。Custom型のNPCでは、エラーも出ずに動きません。また、`Attack`は相手を検知している前提です。

それから、CSVから読み込んでNPC定義を上書きする値は、スポーンの少し後に届きます。OnBeginより後になることもあります。

## 直し方

### 1. スポナーの前提設定と初期化

デバイス側は、「ゲーム開始時に有効」をOFF、「有効化でスポーン」をON、「無効化でNPCを消す」をONにします。

Verse側でスポナーを呼ぶのは、ラウンド開始の関数の中からにします。ゲームが始まった直後に`Spawn`や`SpawnAt`を呼んでも、NPCは出ません（v44.10）。開始で`Reset()` → `Enable()`、終了で`Disable()` → `DespawnAll(false)`です。

### 2. スポーン直後は回数を決めてリトライし、取れたものは覚えておく

0.1秒間隔で20回程度リトライします。1フレームで失敗と決めてしまうと、以後追跡できなくなります。

追跡を始めたときに取れたBehaviorやCharacterは、保持しておきましょう。撃破後には取得できないためです。失敗ログはNPCごとに1回だけにします。

### 3. 移動は`npc_actions_component.NavigateTo`

移動には、全NPC共通の`npc_actions_component`を使います。攻撃は`StopNavigation` → Damage（InstigatorはNPCのfort_character）→ 待機（最低0.1秒）の順です。

ガード種でガード用APIを使う場合は、先に`NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 500.0)`で近づいてから`Attack(Target)`します。`MoveInRangeToAttack()`は「認識している現在のターゲット」が要るので、`Attack`が失敗したときの代わりには使えません。

次の行動を決めるループには、`race { 行動 + Sleep(Interval) / Sleep(Interval*2) }`の形でタイムアウトを付けて、止まったままになるのを防ぎます。対象がいなければ、**自分の位置に`Tether(位置, 半径)`してから`RoamAround()`** します。digestのコメントのとおりで、Tetherが無いとどこへでも行ってしまいます。

追う相手の切り替えは、「今の相手より一定距離以上近いときだけ」にします。移動に失敗した相手は数秒間候補から外し、`NavigateTo`がエラー終了したときだけ選び直します。

### 4. 遅れて届くステータス上書きへの対応

適用済みの倍率を保持しておき、値が届いた時点で「目標と適用済みの差分」だけ掛け直します。ちなみに、NPCの最大シールドが0だと、シールド回復は効きません。

### 5. 周囲判定

v43.00の時点では、Verseに専用のレイキャストはありません。`FindSweepHits`で複数の方向にスイープします。`FindOverlapHits`だと床も返ってきます。

### 6. タグで見つけたスポナーの`SpawnAt`でラウンド開始時に出す

（型チェック済み・v44.00）

```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/SpatialMath }

# スポナーに付ける Verse タグ
spawner_tag<public> := class(tag){}

npc_round_spawn_component<public> := class<final_super>(component):
    # 自分の位置からこの距離（cm）以内のスポナーだけ使う
    @editable
    var SpawnerSearchRadius<public>:float = 1000.0

    var RoundCancelables:[]cancelable = array{}
    var CurrentNpc:?agent = false

    # 誰が呼ぶか: OnSimulate が round manager にサブスクライブする
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set RoundCancelables = array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (C : RoundCancelables):
            C.Cancel()
        set RoundCancelables = array{}
        (super:)OnEndSimulation()

    # ラウンド終了で付随する設定（会話チャンネルなど）を片付けるなら、SubscribeRoundEnded の別の関数に書く。
    # CurrentNpc は消さない（消すと、次のラウンドで「生きていれば出し直さない」が働かない）

    # ラウンド開始: 前ラウンドの NPC が生きていれば出し直さない。消えていた（IsActive[] が失敗した）ときだけ出し直す
    OnRoundStarted()<suspends>:void =
        if (Character := CurrentNpc?.GetFortCharacter[], Character.IsActive[]):
            return
        Here := Entity.GetGlobalTransform().Translation
        if (Spawner := FindSpawner[Here]):
            # SpawnAt の戻り値は ?agent（digest の宣言）。false なら CurrentNpc も空になり、次のラウンドで出し直す
            Spawned := Spawner.SpawnAt(Here)
            set CurrentNpc = Spawned

    # 位置は /Verse.org/SpatialMath の型にそろえる（単位はどちらの型も cm）。
    # Object.GetTransform() は /UnrealEngine.com/Temporary/SpatialMath の型なので FromVector3 で変換してから距離を測る
    FindSpawner(Position:(/Verse.org/SpatialMath:)vector3)<decides><transacts>:npc_spawner_device =
        var Best:?npc_spawner_device = false
        var BestDistance:float = SpawnerSearchRadius
        for (Object : Entity.FindCreativeObjectsWithTag(spawner_tag), Candidate := npc_spawner_device[Object]):
            CandidatePosition := FromVector3(Object.GetTransform().Translation)
            Gap := Distance(CandidatePosition, Position)
            if (Gap <= BestDistance):
                set Best = option{Candidate}
                set BestDistance = Gap
        Best?
```

`SpawnAt`を呼ぶ側まで書いた、完全なサンプルです。

Scene Graphのcomponentから、NPCを自分のentityの位置に出したい場合は、スポナーを`@editable`のデバイス参照で持たないでください。デバイス参照はMCPから設定できない・保存されないことがあるためです（[Verseからクリエイティブデバイスを参照する方法と配置の管理](DeviceReferenceAndLookup.md)）。

代わりに、**Verseタグ**（`class(tag){}`）を付けたスポナーを`FindCreativeObjectsWithTag(spawner_tag)` → `npc_spawner_device[Object]`で探し、SearchRadius内の最寄りを使います。

デバイス側は、自動で出さないように設定します。

- 「ゲーム開始時に有効」オフ
- 「有効化でスポーン」オフ
- 「タイマーでスポーン」オフ
- スポーン上限1

これで、Verseの`Spawner.SpawnAt(位置)`だけで出ます（戻り値は`?agent`）。

ラウンド開始（`fort_round_manager.SubscribeRoundStarted`）で出して、前のラウンドのNPCが`GetFortCharacter[].IsActive[]`なら出し直しません。二重に出さないためです。

会話チャンネルなどの付随する設定を片付ける場合は、ラウンド終了（`SubscribeRoundEnded`）で別に行います。このとき、NPCの参照は消さないでください。

位置の型には注意が必要です。`SpawnAt`と`Entity.GetGlobalTransform()`は`/Verse.org/SpatialMath`、`Object.GetTransform()`は`/UnrealEngine.com/Temporary/SpatialMath`の型です。単位はどちらもcmですが、軸の表し方が違います。`Distance`に混ぜるとエラーになるので、`FromVector3`でそろえてから測ります。サンプルの`SpawnerSearchRadius`は1000.0なので、10m以内のスポナーを探します。

出てきたNPCの`persona_component`、`npc_actions_component`、`guard_actions_component`は、`NpcAgent.GetComponent[...]`で読みます。無ければ`FindDescendantComponents`の先頭で読みます。AI会話のNPCは[AIのNPCと会話](ConversationsAndPersonaNpc.md)にあります。

**NPC定義にVerseの`npc_behavior`が指定されていないと、これらの`GetComponent`は全部失敗します**。動きが要らないNPCでも、`OnBegin`で`Sleep(Inf)`するだけの空の振る舞いを作って、定義に指定してあげてください。

1とこの6の使い分けは次のとおりです。ゲーム開始/終了で一括に出し消しする場合は1（Enable / Disable）、台座ごとに位置を決めて1体ずつ出す場合は6（SpawnAt）を使います。

### 7. 動物ならスポナーなしで出せる

イノシシ・オオカミ・ニワトリ・ラプトルは、`boar_template{}`などをVerseで作って`AddEntities`すれば、AI付きで出ます。人型のNPCは従来どおりスポナーを使います。詳しくは[野生動物をVerseから出す](WildlifeEntities.md)を見てください。

v44.00のdigestには、人型の`guard_template`も入っています。作り手が見た目を変えられるガードのentity prefabですが、`@experimental`です。NPCへのoutfitもexperimentalで、公開できません。動物の`*_template`も`@experimental`のままです。

v44.10の実機では、`guard_template{}`をVerseで出して`NavigateTo`で歩きました。ただし公開はできません。

また、HealthPipelineには既知の制限があります。`fort_health`などのFortniteの体力が効くのは、NPCテンプレートのentityだけです。自作のentityの体力は、自前のプールで持ちます（[ヘルスパイプライン](HealthPipeline.md)）。

ほかに、v44.00のdigestでは`npc_actions_component.DefaultMovementType`（`var<private>`、`<protected>`）が見えます。派生から読むだけで、外からは変えられません。

### 8. NPCのスポーンが止まる原因と対策

スポーンが止まる可能性があるのは、次の3つの場合です。

1. 出現直後にキャラクターを取得できず、撃破を待つ処理が終わらないまま一覧に残って、上限を埋める。
2. 出現のawait中にラウンドが打ち切られ、出た敵が記録されずにスポナーの上限を埋める。
3. Spawnの呼び出しが戻らず、ループが止まる。

対策として、取得は回数を決めてリトライします（2）。出現と記録は、打ち切りに巻き込まれない場所でまとめて行います。Spawnの待ちには、例えば10秒のタイムアウトを付けます。

さらに、一覧とは別に実際のキャラクター数を1秒ごとに数える処理を足すと安心です。0が「出現間隔＋猶予」より長く続いたら、スポーン処理を止めて再起動します。スポナーを取り直し、取り残されたNPCを片付けます。

### 9. NPCの大きさ・定義の取り違え

**スポーン時にVerseからentityのスケールへ倍率を掛けると、足元がずれて浮いて見えました**。

NPCの大きさは、NPCキャラクター定義のScaleモディファイアで決めて、Verseでは変えないのが安全です。エンジン側のモディファイアとVerseの倍率は掛け算になります（[アイテム付与・インベントリ・クラス設定・装備VFX](ItemsInventoryAndClassSetup.md)の5）。

大きさのような値は、2か所以上で設定していないか、次の4つを見比べて確かめます。

- コード
- データ（CSVなど）
- NPC定義アセットのモディファイアとVerse Behaviorの値
- prefab

`npc_character_definition`は、Verseで等価比較できません（型の比較がビルドエラーになります）。種類別に数えたい場合は、データ側のキー名などを手がかりにします。種類を表すenumを定義に持たせる設計にしても大丈夫です。

見た目が同じNPCのバリエーションは、画面を見ても区別がつきません。ログの種類名を画面にも出して見分けましょう。

また、CSV → JSON → レベルの設定というデータが一致していても、NPC定義アセット側のBehaviorクラスが誤設定になっている可能性があります。複数の定義をPythonでまとめて読んで、比べてみましょう。

### 10. v44.10のNPC動作APIの変更

公式のリリースノートによると、NPC動作APIは、`npc_actions_component`を通して、NPCをScene Graphの一部として扱う形になりました。

NPCを動かす古いinterfaceの`navigable`（digest上の綴りは`navigatable`）・`focus_interface`・`fort_leashable`は廃止されました。ただし、digest（v44.10）には3つの宣言が残っています。

移行先は`npc_actions_component`で、`guard_actions_component`はガード種用です。古いinterfaceを使っていたコードは、digestの差分とビルドで確かめてから書き換えてください。

ちなみに、v44.00より前のバージョンでは、NPCのactionの実行中にVerseの実行時エラーが起きると、サーバーがクラッシュしました。これはv44.00のリリースノートで修正されていますが、エラー自体は直す対象です。

### 11. NPCの動かし方とスポナーの設定

ここは公式ドキュメントの内容です。

**移動・注視（`npc_actions_component`）**: `GetFortCharacter[]`で取った`fort_character`から、`GetComponent[npc_actions_component]`で引きます。Custom / Guard / Wildlifeのどれでも、`NavigateTo`と`Focus`が使えます。`navigation_target`はagentか位置から作ります。`NavigateTo`の戻りは、成功・失敗の種類を持つ`result`です。

`Focus(Pos)`は`?LockFocus`がデフォルトでtrueで、呼び出しが完了しません。他の動作と`race`で並べ、各ブロックは同じ`result`型で終えます。

**リーシュ（持ち場の半径）はガード専用**です。`GetComponent[guard_actions_component]`で引き、`Tether(位置, 半径)` / `Tether(entity, 半径)` / `Untether()`を使います。v44.10時点の公式ドキュメントでは、CustomとWildlifeは使えません。内側と外側の2つの半径（cm）があります。

種類ごとの違いは次のとおりです。

| できること | 使える種類 |
|---|---|
| アイテムを装備して戦う、インベントリのモディファイア | Guardだけ |
| 見た目の差し替え（Character Cosmetic Retargeting） | GuardとCustomだけ |

VerseのNPC動作クラスを改名・削除すると、使っていたスポナーやNPC定義には、保存していた値が仮の値（placeholder）として残り続けます。直し方は、公式のData Recovery Systemのページにあります。

**スポナーの設定**: デバイスはBetaで、公開はできますが変更で壊れる可能性があります。`Spawn Count`は同時に出せる数で、1回の有効化では1体ずつ出ます。`Total Spawn Limit`は`Allow Infinite Spawn`がfalseのときに出せる総数の上限で、`Reset Total Spawn Count`で戻せます。

`Spawn Through Walls`のデフォルトはtrue、`Despawn AIs When Disabled`のデフォルトはfalseです。スポナー側の`Additional NPC Character Modifiers`は、定義側のモディファイアを上書きします。`NPC Behavior Script Override`で、定義の振る舞いを差し替えることもできます。

Characterデバイスは、`Interact Type`を`Send Event Only`にしたときだけ操作できます。`Character Slot`を使うと、Character Device Controllerからまとめて操作できます。`Use Live Link`はエディタ専用です。

Characterデバイスとガードスポナーは単体の簡易キャラクター用で、Fortniteのアウトフィットに限られます。自作メッシュのNPCは、NPCスポナー＋Custom定義を使います。IP付きのキャラクターは、そのIP専用のプロジェクトでしか使えません。

Sidekickは、Custom定義のCosmeticモディファイアで選び、Sidekick APIで動作を作ります。

## やってしまいがちなこと

`Attack`が失敗したときに代わりに`MoveInRangeToAttack`を呼んでも、ターゲットが無いので同じく失敗します。先に`NavigateTo`で近づきましょう。Tether無しの`RoamAround`は、どこまでも行ってしまいます。

基底クラスを直接継承したcomponentが一度も動かない場合は、`FindDescendantComponents(特定の基底)`で検索している型を確認してください。テレポートの着地点にNPCスポナーを重ねるのも避けます（[プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)）。

振る舞いを指定していないNPC定義は、Verseから扱うと`GetComponent`が全部失敗します。空の`npc_behavior`を指定してください。

## 関連
- [野生動物をVerseから出す](WildlifeEntities.md)
- [AIのNPCと会話](ConversationsAndPersonaNpc.md)
- [ヘルスパイプライン](HealthPipeline.md)
- [Verseからクリエイティブデバイスを参照する方法と配置の管理](DeviceReferenceAndLookup.md)
- [プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)
