# NPC スポナーと NPC の制御

> 要約: `npc_spawner_device` を Verse / Scene Graph から制御するときの初期化タイミング、スポーン直後に Behavior が取れない問題、移動・攻撃 API の選び方、タグで見つけたスポナーの `SpawnAt` でラウンド開始時に出す形。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- `SpawnAt` の直後は `GetNPCBehavior[]` や Character が解決できないことがある。`Sleep(0.0)` 1 回では足りない。撃破後も Behavior を引けないことがある。
- `guard_actions_component` はガード種の NPC 専用で、Custom 型の NPC ではエラーも出ずに動かない。`Attack` は相手を検知している前提。
- NPC 定義の CSV 由来の上書き値はスポーン少し後（OnBegin 後のこともある）に届く。

## 解決策

### 1. スポナーの前提設定と初期化
- デバイス側: 「ゲーム開始時に有効」OFF、「有効化でスポーン」ON、「無効化で NPC を消す」ON。
- Verse 側: `OnSimulate` で `Disable()`（デバイスの準備を待つため OnBegin ではなく）。開始で `Reset()` → `Enable()`、終了で `Disable()` → `DespawnAll(false)`。

### 2. スポーン直後は有限リトライ、取れたものは覚えておく
- 0.1 秒間隔で 20 回程度リトライする。1 フレームで失敗確定にすると以後追跡不能になる。
- 追跡開始時に取れた Behavior / Character を保持しておく（撃破後に引けないため）。失敗ログは NPC ごとに 1 回だけ。

### 3. 移動は `npc_actions_component.NavigateTo`
- 全 NPC 共通の `npc_actions_component` を使う。攻撃は `StopNavigation` → Damage（Instigator は NPC の fort_character）→ 待機（最低 0.1 秒）。
- ガード種でガード用 API を使う場合は、先に `NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 500.0)` で近づいてから `Attack(Target)`。`MoveInRangeToAttack()` は「認識している現在の標的」が要るので、`Attack` が失敗したときのフォールバックには使えない（v43.00 の digest と実機で確認）。
- 思考ループは `race { 行動 + Sleep(Interval) / Sleep(Interval*2) }` でタイムアウトを付け、ハングを防ぐ。対象がいなければ **自分の位置に `Tether(位置, 半径)` してから `RoamAround()`**。digest のコメントどおり「Tether で半径を決める。無ければどこへでも行く」（v43.00 の digest と実機で確認）。
- 追跡対象の付け替えは「今の相手より一定距離以上近いときだけ」（ヒステリシス）。移動失敗した相手は数秒候補から除外。`NavigateTo` がエラー終了したときだけ選び直す。

### 4. 遅れて届くステータス上書きへの対応
- 適用済み倍率を保持し、値が届いた時点で「目標 / 適用済み」の差分だけ掛け直す。
- NPC の最大シールドが 0 だとシールド回復は効かない。

### 5. 周囲判定
- Verse に専用レイキャストは無い（v43.00 時点）。`FindSweepHits` を複数方向に掃引する（`FindOverlapHits` は床も返る）。

### 6. タグで見つけたスポナーの `SpawnAt` でラウンド開始時に出す（片側だけ確認（v43.00 実機））
- Scene Graph component から NPC を「自分の entity の位置」に出すときは、スポナーを `@editable` のデバイス参照で持たず、**Verse タグ**（`class(tag){}`）を付けたスポナーを `FindCreativeObjectsWithTag(spawner_tag)` → `npc_spawner_device[Object]` で探し、SearchRadius 内の最寄りを使う（デバイス参照は MCP から設定できない・保存されない事例がある。[DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)）。
- デバイス側は自動で出さない: 「ゲーム開始時に有効」オフ、「有効化でスポーン」オフ、「タイマーでスポーン」オフ、スポーン上限 1。Verse の `Spawner.SpawnAt(位置)` だけで出す（戻り値 `?agent`）。
- ラウンド開始（`fort_round_manager.SubscribeRoundStarted`）で出し、前ラウンドの NPC が `GetFortCharacter[].IsActive[]` なら出し直さない（二重に出さない）。付随する設定（会話チャンネルなど）を片付けるなら、ラウンド終了（`SubscribeRoundEnded`）で別に行い、NPC の参照は消さない。
- `SpawnAt` を呼ぶ側まで書いた完全なサンプル（型チェック済み・v44.00）。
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
    # 自分の位置からこの距離（メートル）以内のスポナーだけ使う
    @editable var SpawnerSearchRadius<public>:float = 10.0

    var RoundCancelables:[]cancelable = array{}
    var CurrentNpc:?agent = false

    # 誰が呼ぶか: OnSimulate が round manager に購読する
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

    # 位置は /Verse.org/SpatialMath（メートル）にそろえる。
    # Object.GetTransform() は /UnrealEngine.com/Temporary/SpatialMath（cm）なので FromVector3 で変換してから距離を測る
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
- 位置の型に注意: `SpawnAt` と `Entity.GetGlobalTransform()` は `/Verse.org/SpatialMath`（メートル）、`Object.GetTransform()` は `/UnrealEngine.com/Temporary/SpatialMath`（cm）で型が違う。`Distance` に混ぜるとエラーになるので、`FromVector3` でそろえてから測る（v44.00 の digest の宣言）。
- 出てきた NPC の component（`persona_component`、`npc_actions_component`、`guard_actions_component`）は `NpcAgent.GetComponent[...]`、無ければ `FindDescendantComponents` の先頭で読む。AI 会話の NPC は [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)。
- **NPC 定義に Verse の `npc_behavior` が指定されていないと、これらの `GetComponent` は全部失敗する**（片側だけ確認（v43.00 実機））。動きが要らない NPC にも、`OnBegin` で `Sleep(Inf)` するだけの空の振る舞いを作って定義に指定する。
- 1 と 6 の使い分け: ゲーム開始/終了で一括に出し消しするなら 1（Enable / Disable）、台座ごとに位置を決めて 1 体ずつ出すなら 6（SpawnAt）。

### 7. 動物ならスポナーなしで出せる
- イノシシ・オオカミ・ニワトリ・ラプトルは、`boar_template{}` などを Verse で作って `AddEntities` すれば AI 付きで出る（片側だけ確認（v43.00 実機））。人型の NPC は従来どおりスポナーを使う。詳細は [WildlifeEntities](WildlifeEntities.md)。
- v44.00 の digest には、人型の `guard_template`（作り手が見た目を変えられるガードの entity prefab）が入っているが `@experimental`。NPC への outfit も experimental で公開できない（digest とリリースノート（v44.00））。動物の `*_template` も v44.00 で `@experimental` のまま。
- v44.00 のリリースノートに書かれた HealthPipeline の既知の制限: Fortnite の体力（`fort_health` など）が効くのは NPC テンプレートの entity だけ。自作の entity の体力は自前のプールで持つ（→ [HealthPipeline](HealthPipeline.md)）。
- v44.00 の digest で `npc_actions_component.DefaultMovementType`（`var<private>`、`<protected>`）が見えるようになった。派生から読むだけで、外からは変えられない。

### 8. NPC のスポーンが止まる経路と安全網（未検証）
- 止まりうる経路: (1) 出現直後にキャラクターを取得できず、撃破待ちが成立しないまま一覧に残って上限を埋める。(2) 出現の await 中にラウンドが打ち切られ、出た敵が記録されずにスポナーの上限を埋める。(3) Spawn の呼び出しが戻らず、ループが止まる。
- 対策: 取得は有限リトライ（2）。出現と記録は、打ち切りに巻き込まれない場所でまとめて行う。Spawn の待ちにはタイムアウト（例 10 秒）を付ける。
- 一覧とは別に、実際のキャラクター数を 1 秒ごとに数える見張りを置き、0 が「出現間隔＋猶予」より長く続いたらスポーン処理を止めて再起動する（スポナーの取り直し、取り残された NPC の片付け）。

### 9. NPC の大きさ・定義の取り違え（未検証）
- **entity のスケールを Verse で変えると足元が浮く**（コードと画像からの見立てで、実機では見ていない）。スポーン時に倍率を掛ける方式は、体の中心を基準に拡大されて足元がずれ、浮いて見えた。NPC の大きさは NPC キャラクター定義の Scale モディファイアで決め、Verse では変えない方針が安全。エンジン側のモディファイアと Verse の倍率は掛け算になる（→ [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md) の 5）。
- 大きさのような値の設定元が 2 重になっていないかは、コード、データ（CSV 等）、NPC 定義アセットのモディファイアと Verse Behavior の値、prefab の 4 方向から照合する。気づかないうちに設定元がアセットから Verse へ移っていて、変更の経緯が残っていなかった例がある。
- NPC 定義（`npc_character_definition`）は Verse で等価比較できない（型の比較がビルドエラー）。種類別に数えるなら、データ側のキー名など別の手がかりで数える。種類を表す enum を定義に持たせる設計へ寄せてもよい。
- 見た目が同一の NPC のバリエーション（強い種類と、タンク種類が同じ見た目の prefab を使う）は、観測を誤らせる。ログの種類名を画面にも出して見分ける。データ（CSV → JSON → レベルの設定）が一致していても、NPC 定義アセット側の Behavior クラスの誤設定がありうる。複数の定義を Python でまとめて読んで比べる。

## アンチパターン
- `Attack` が失敗したら `MoveInRangeToAttack` に逃げる（標的が無いので同じく失敗する。先に `NavigateTo` で近づく）。
- Tether 無しで `RoamAround`（どこまでも行く）。
- 基底クラスを直接継承した component が、`FindDescendantComponents(特定の基底)` に拾われず一度も動かない（検索している型を確認する）。
- テレポートの着地点に NPC スポナーを重ねる（→ [TeleportAndStasis](TeleportAndStasis.md)）。
- 振る舞いを指定していない NPC 定義を Verse から扱おうとする（`GetComponent` が全部失敗する。空の `npc_behavior` を指定する）。

## 関連
- [WildlifeEntities](WildlifeEntities.md)
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)
- [HealthPipeline](HealthPipeline.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [TeleportAndStasis](TeleportAndStasis.md)
