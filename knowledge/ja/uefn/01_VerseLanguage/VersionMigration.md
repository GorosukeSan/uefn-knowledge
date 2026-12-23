# UEFN バージョン更新時の Verse API 移行

> 要約: 古いプロジェクトを新しい版で開いたら全ファイルにビルドエラーが出た、という人向けに、Verseで直す所を版ごとにまとめて紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（行ごとの印に従う。ビルドで確かめたのは 6-1 など一部）

## バージョンを上げるときのチェックリストです
モジュールパスが移動したり、クラス修飾子の要求が変わったりすると、全ファイルにビルドエラーが出ます。改行コードもCRLFからLFに変わっていたため、差分を比べると全行が違うように見えます。

下の節は版ごとに分けています。v44.00の分は6、v44.10の分は7です。

## 版ごとの変更

### 1. 37.50 → 42.40で必要だった変更
| 変更前 | 変更後 |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }`（v43.00 digestでは旧モジュール全体が新モジュールへの`@deprecated`の別名。`ConsumeEntitlement`など17件。パスの置換だけで通る） |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)`（`?concrete_subtype(entitlement_offer)`の @editableに渡すため） |

差分を取るときは、`diff --strip-trailing-cr`を使うと改行コードの違いを無視できます。

### 2. v43.00でVerseコードに影響するもの
根拠は、v42.40 → v43.00のdigestの差分（APIの正本）とリリースノート、実機での検証です。実機やビルドで確かめた所は、表の中にそう書いています。それ以外はまだ確認していないので、v43以降で変わった可能性があります。

#### 2-1. 汎用APIと言語
| 変更 | 内容 | 対応 |
|---|---|---|
| `event`の購読 | `event(t)`が`listenable(t)`を継承し、`Subscribe(Callback(:t):void)<transacts>:cancelable`を追加（`@available{MinUploadedAtFNVersion := 4300}`）。`event(int)` / `event()`のSubscribeと`listenable(int)`への代入はビルドで確認（v43.00）。コールバックが呼ばれ、Cancel後は呼ばれないことを確認済み（v43.00） | Awaitループはそのまま使用可能。購読するならcancelableを保持（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)、[SubscriptionLifecycle](SubscriptionLifecycle.md)） |
| `MakeProxyListenable` / `proxy_listenable` | `MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)`。中身を隠してSignalさせない形。proxyのAwait / Subscribeは、元への直接の購読と同じタイミングで値を受け取る（確認済み（v43.00）） | 公開イベントは「非公開event ＋ 公開listenable」（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)の3） |
| `agent_group.AddMember` / `RemoveMember` | 戻り値が`result(comparable, …_error)` → `result(void, …_error)`。リリースノートに記載なし | **戻り値を変数に受けるだけ、または`GetSuccess[]`で成否を見るだけなら直さなくて大丈夫**（ビルドで確認（v43.00））。成功値を`comparable`として使っていた場合だけ修正 |
| `tag_view` / `GetTags` | `tag_view`と`creative_object_interface.GetTags()`に`@deprecated`（移行先は`has_tags`）。`tag_search_criteria`も非推奨 | 警告が出る。entity / creative objectの`has_tags`（`ContainsTag[型]`など）か`FindCreativeObjectsWithTag(型)`へ |
| 配列の`Last[]` | `(Input:[]t).Last()<computes><decides>:t`（空なら失敗）と`Last(OffsetFromLast:int)`（`Length <= OffsetFromLast`か負で失敗）。`@available{4300}`。`[1,2,3].Last[]`=3、`Last[1]`=2、空配列と`Last[3]`は失敗（確認済み（v43.00）） | 自作の`Last`拡張との衝突を確認（→ [NameResolutionAndModules](NameResolutionAndModules.md)） |
| `clock` / `SecondsSinceEpochClock` | `clock := interface<computes><epic_internal>`、メソッドは`GetSeconds()<reads>:float`だけ。`SecondsSinceEpochClock:clock`はUnix秒で、`GetSecondsSinceEpoch()`と同じ値（確認済み（v43.00）） | clockは`<epic_internal>`なので自作しない前提（未検証。digestの宣言からの読み）。経過時間は`GetSimulationElapsedTime()` |
| `timer`（`@experimental`） | `timer := class(clock, playable)`。`@editable ReferenceClock:clock`、`@editable var PlayRate / StartSeconds / EndSeconds:float`、`SetSeconds(NewSeconds:float):void`、`GetSeconds<override><final>()<reads>:float`。`ReferenceClock := SecondsSinceEpochClock`で作成でき、終点で`StopEvent(Finished)`、Stopで開始値に戻る（確認済み（v43.00）） | 使い方は[TimerAndPlayable](TimerAndPlayable.md)。BuildAllで2304は出ない（確認済み（v43.00））が、公開時の扱いはv43.00時点で未確認 |
| `playable`（`@experimental`） | `Play()` / `Pause()` / `Resume()` / `Stop()`（すべて`:void`、指定子なし）、`var<protected> IsPlaying<public>` / `IsPaused<public>:logic`、`PlayEvent` / `PauseEvent` / `ResumeEvent:listenable()`、`StopEvent:listenable(playable_stop_reason)`。実装側は`<protected>`の`SignalablePlayEvent`などをSignal。自作クラスで実装でき、購読側に届く（確認済み（v43.00）） | `playable_stop_reason`は`enum<open>`（Explicit / Finished）なのでcaseに`_`が必要（→ [TimerAndPlayable](TimerAndPlayable.md)の4） |
| `awaitable` | `<native>`が外れただけ（使い方は同じ） | なし |
| `timeline_element.Order` | `/Verse.org/Timeline`の要素に`@editable Order:rational`。Begin / Updateは昇順、Endは降順（digestの宣言） | → [TimerAndPlayable](TimerAndPlayable.md)の5 |
| `Diagnostics.export_metadata` | `<epic_internal>`のattribute。自作コードに`@export_metadata`を書くと3593（ビルドで確認（v43.00）） | 使わない |
| Items / Weaponsのentityクラス | 既存の約1400クラスから`<final>`が外れた（新規追加ではない）。Verseで継承して`AddEntities`が可能（確認済み（v43.00）） | 継承しても武器のcomponentが付くとは限らない（→ [ClassAndTypeDesign](ClassAndTypeDesign.md)の6） |
| フィールド初期化での参照 | 前に宣言した`<final>`で非`@editable`のフィールドを初期化式で参照可能 | → [ClassInitialization](ClassInitialization.md) |
| persistent varの上限 | **プロジェクト全体で6個**、クラス以外の値のweak_mapは3個まで（3502）。リリースノートの「1モジュールあたり4 → 6」はモジュール単位に読めて誤解しやすい（ビルドで確認（v43.00）） | → [WeakMapScopes](WeakMapScopes.md)の5 |

##### 使用例: eventの購読と配列のLast

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

round_log_component<public> := class<final_super>(component):
    var Rounds<private>:[]int = array{}
    var Subscriptions<private>:[]cancelable = array{}
    RoundFinishedEvent<public>:event(int) = event(int){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # v43.00 から自前の event も Subscribe できる
        set Subscriptions = array{RoundFinishedEvent.Subscribe(OnRoundFinished)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        RoundFinishedEvent.Signal(10)
        RoundFinishedEvent.Signal(25)

    OnRoundFinished<private>(Score:int):void =
        set Rounds += array{Score}
        # Last は空の配列で失敗する
        if (Newest := Rounds.Last[]):
            Print("last score: {Newest}")
```
（型チェック済み・v44.10）

v43.00で増えた`Subscribe`と`Last[]`を使うと、このように書けます。`Subscribe`が返すcancelableは、終了のときに必ず解除します。型チェックまでで、UEFNでは動かしていません。

#### 2-2. 他のカテゴリの変更
ここは一言ずつにします。詳しくは各カテゴリのページを見てください。

Progressionは、APIが再設計されました。`quest`が`objective`のサブクラスになり、`quest_objective` / `progress_quest_objective`は削除されました。`JoinQuest` / `AbandonQuest`は`quest.Join` / `quest.Abandon`へ移っています。v42のAPIで書いたコードはコンパイルエラーになり、ビルドではエラーが10件出ました。原因は次の通りです。

| 原因 | エラー |
|---|---|
| `progress_quest_objective` | 3506（Unknown identifier） |
| `fort_quest_collection.JoinQuest` | 3506（Unknown member） |
| basic_questの派生にName / Description / ShortDescription / Iconが無い | 3506 |
| クエスト生成時に`Collection`の初期化が必要 | 3600 |
| `set Quest.Rewards` | 3509 |

entitlement報酬の生成は通ります。questのJoin系は`result(void, []quest_error)`を返します（[OutcomeTypes](OutcomeTypes.md)）。

実機では、`objective.Complete`は2回目もokを返して`OnComplete`がもう一度呼ばれます（冪等ではありません）。Activateしていなくても通ります。`progress_objective`も、ActivateしていなくてもRequiredProgressに届くとCompleteになります。完了の処理は、自分で1回に絞ってください。クエストの設計は04_Gameplay_Platformのページで紹介しています。

Scene Graphカメラは、`FieldOfViewDegrees`と`GlobalModifierPosition` / `VisualModifierPosition`が3506になります。`FieldOfView`への代入と`Pre/Post/PresentationCameraModifiers`はビルドが通ります。

単位は、v43のdigestの`FieldOfView`のコメントでラジアン（16:9基準の水平画角、Hor+）と明記されているので、度の値はラジアンに直してください。旧い位置定数は、`AddModifier`だけでなく、`AddCamera[Camera, GlobalModifierPosition]`のように優先度の引数に渡していた所も直します。旧い定数とPre / Post / Presentationの対応は、まだ確認していません。詳しくは[`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)の4です。

AIは、`navigatable` / `focus_interface` / `fort_leashable`が非推奨になりました（移行先は`npc_actions_component` / `guard_actions_component`）。

interactableは、`OnStarted`が長押しの開始時に呼ばれるようになった破壊的変更があります。完了したときの処理は`SucceededEvent`へ移してください。`interactable_duration`の`InteractDuration` / `MaxSimultaneousInteractors`からは`@editable`が外れました。こちらは実機で確認していません。

名前解決では、リフレクトされたアセットを持つモジュールがプロジェクト全体から見えるようになりました。また、Verseマテリアルの継承で、修飾付きのメンバーアクセスがunknown memberになったり、同じ名前の拡張メソッドが衝突したりします。どちらもリリースノートの破壊的変更で、まだ確認していません（[NameResolutionAndModules](NameResolutionAndModules.md)）。

### 3. 言語バージョンでの非推奨
非推奨の書き方は、保存したときの警告として出て、言語バージョンを上げるとエラーになります。Version 1で非推奨になったのは、`set`の中の失敗する可能性がある式、区切りを混ぜた暗黙のブロック、識別子の`local`です（[PublishCompatibilityRules](PublishCompatibilityRules.md)）。

標準ライブラリに名前が追加されただけでも、今あるコードが名前の衝突でビルドできなくなることがあります。

32.00でV1が安定版になり、V2が不安定版として追加されました。40.00の時点では、V2は実験的でUEFNのプロジェクトでは使えないとされていました。今の版でいつから選べるかは未確認です。

### 4. 新しい版のAPI差分を自分で取る
digestはローカルにあるので、公開リポジトリの更新を待たなくても大丈夫です。`%LOCALAPPDATA%\UnrealEditorFortnite\Saved\VerseProject\<プロジェクト>\Digests\BuiltIn\{Fortnite,UnrealEngine,Verse}`に、そのプロジェクトを最後にビルドした版の`*.digest.verse`が残ります。

アップデート後に一度Verseビルドしてからコピーすれば、新版を保存できます。古い版は、まだ新版でビルドしていない別のプロジェクトのキャッシュから拾えます。同じ版かどうかはdigestのハッシュ（`md5sum */Digests/BuiltIn/*/*.digest.verse | sort`）で見分けてあげます。インストール先にあるFortnite側のJSONも一緒に保存しておくと、比較の材料になります。

差分は、行単位ではなく宣言単位で取ってください。digest.verseはプロジェクトごとにクラスの並び順が違うので、行diffだと数千行のノイズになります。(モジュールパス, 名前)をキーにして宣言を比べます。

同じ書き換えが大量に出るモノ（武器クラス千件以上の`<final>`削除など）は、1行にまとめると読めます。名前を取り出す正規表現は、`var<private> X`のような指定子付きの`var`も拾えるように、先頭に`(?:var(?:<[^>]*>)?\s+)?`を付けます。

リリースノートの内容は、ビルドで確かめるのがオススメです。手順はこうです。

1. 検証用プロジェクトに、項目ごとの小さな.verse（`<確認用フォルダ>/CheckNN_<内容>.verse`など）をMCPの`SolarisEditor.VerseSourceEditorSubsystem.WriteFile`で置きます。
2. 同じツールセットの`BuildAll`の診断（severity / code / message / filePath / span）を記録します。
3. ソースごと保存します。
4. プロジェクトから削除して再ビルドし、エラーが0件に戻ったことを確かめます。

この方法で、weak_mapの上限がリリースノートの記述（モジュール単位）と違い、プロジェクト全体で数えられることが分かりました（[WeakMapScopes](WeakMapScopes.md)の5）。v43.12まで、Verseファイルの書き込みとビルドのMCPツールセットは`VerseToolset.VerseToolset`（WriteFile / BuildAll）でした。

最初のビルドでは、構文エラー1件がほかのエラーを隠すことがあります。直して再ビルドし、全部のエラーを見てから結論を出してください（[CompileErrorCodes](CompileErrorCodes.md)）。確認用フォルダの名前は英字で始めます。数字で始めると3005になります（[NameResolutionAndModules](NameResolutionAndModules.md)の7）。

### 5. v43.10〜v43.12で影響したもの
Scene Graphのカメラ部品の`fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier`が`epic_internal`になりました（3593）。`AddModifier`の引数も`modifier(camera_state)`1つに変わっています（3509）。カメラ側の対応は[`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)などを見てください。

実験的なAPIが一括で使えなくなったので、次の手順で移行します。
1. digestの`@experimental`の宣言（230件）を機械的に拾い、全`.verse`と突き合わせて使用箇所を洗い出します（同じ名前の自作変数の誤検出は除きます）。
2. 配置済みのcomponentが保存時に外れないように、クラス・`@editable`・enumは残して中身だけコメントアウトします（[PublishCompatibilityRules](PublishCompatibilityRules.md)の7）。
3. レベルとprefabの全entityで該当するcomponentが0件なのを読んで確かめ、BuildAllのエラーが0件になるのを確かめます。

また、v43.00以降は、競合マーカー（`<<<<<<<` / `>>>>>>>`）がファイルに残るとビルドできません。呼び出し側まで直してある方を採用して、自分の修正は捨ててください。バックアップは遅れて終わったコピーで上書きされることがあるので、元の版はリビジョン管理の履歴を信用しましょう。

### 6. v44.00で影響するもの
根拠は、v43.12 → v44.00のdigestの差分とリリースノート、v44.00のビルドです。

#### 6-1. ビルドが壊れるもの
| 変更 | 症状 | 対応 |
|---|---|---|
| `/Verse.org/SceneGraph`に`UI`モジュールが追加 | 自分の`UI`フォルダ（モジュール）を参照するファイルで`using { /Verse.org/SceneGraph }`もしていると3588（v43.12までは出ない） | `using { Parent.UI.Sub }`のように親から書くか完全修飾（→ [NameResolutionAndModules](NameResolutionAndModules.md)の9） |
| `vector2` / `vector2i`が`/UnrealEngine.com/Temporary/UI`へ移動 | UIと`Temporary/SpatialMath`を両方usingしたファイルでvector2の関数・演算子が3518（v43.12までは出ない） | 片方のusingを外すか修飾（→ [SpatialMathTypes](SpatialMathTypes.md)の8） |
| 削除: `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | 3506 | v44.00時点では代わりなし（リリースノートでは、いずれ戻るかもしれないという扱い） |
| 削除: `fort_skydive_component`の`TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`（とSet） | 3506（Unknown member） | `FreeFall*`と`Diving*`の2系統（例`FreeFallTerminalVelocity`、`DivingMaxLateralSpeed`）へ |
| 削除: `weighted_loot_pool.Options` | 3506 | `AddOption` / `GetOptions` / `RemoveOption` |

このうち3588の`UI`と3518のvector2の衝突は、ダイジェストを読むだけのstandaloneの型チェッカーでは検出できません。新版に上げたら、必ずUEFNのBuildAllで全ファイルをビルドしてください。

#### 6-2. digestで見えるもの
digestの宣言から読んだ内容で、ビルドではまだ試していません。

| 変更 | 内容 | 対応 |
|---|---|---|
| `fort_locomotion_component.SprintSpeed`削除 | スプリントは新しい`fort_sprint_component`へ。`JogSpeed`と後退・横移動の速度倍率を追加。`RunSpeed`の説明は「前進の速度」に変更 | 使っていたら書き換え（04_Gameplay_Platformの移動の項） |
| `fort_crouch_component.CrouchSpeed`削除 | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | 同上 |
| `health_component.HealthPools`（@editable）削除 | プールは`AddHealthPool`などコードで設定。配置済みentityに保存されていた値は破棄（リリースノート） | 初期化でプールを追加 |
| `health_adjustment_context.Contributors` | `Participants`に名前変更 | 置換 |
| `basic_lootable_component.SourceLootPools`削除 | `AddLootPool` / `GetLootPools` / `RemoveLootPool` | 同上 |
| Perception | `Get{Current}{Sight,Hearing,Touch}Data`削除。イベントの`Detector` / `DetectedEntity`などはhandle型（`entity_handle`など） | handleから`GetEntity[]`で取得。`MakeEntityHandle(entity)`を追加（`@experimental`） |
| カメラ | `FarClippingPlaneDistance`削除、`NearClippingPlaneDistance`は`?float` | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)を参照 |
| `@experimental`が外れたもの | Scene Graphカメラ一式、HealthPipeline一式、`fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`、`modifier` / `modifier_stack` | 公開可能（リリースノート）→ [PublishCompatibilityRules](PublishCompatibilityRules.md) |
| `/Verse.org/SpatialMath`版の多重定義 | `TeleportTo`、`agent.Respawn(transform)`、`GetGlobalViewTransform`、`keyframe_delta.DeltaTransform` | 変換せずに渡せる（→ [SpatialMathTypes](SpatialMathTypes.md)の1） |
| `entity`が`origin`を実装、`(entity).IsInScene[]` | `@available{4400}` | → [`RuntimeEntityConstruction.md`](../02_SceneGraphDesign/RuntimeEntityConstruction.md) |

#### 6-3. リリースノートだけのもの
`/UnrealEngine.com/Temporary/SpatialMath`は非推奨です。永続化したvector3の型と`@editable`のvector3は、移行の前に[SpatialMathTypes](SpatialMathTypes.md)の9を読んでください。

componentの付け替え（構築したentity以外への`AddComponents`、entity間の移動）は、44.00ではエラーログ（`LogEntity: Error`）が出るだけです。将来は禁止するとされています（[`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。

entity / prefabの名前は、Verseの識別子の規則に従います（空白と先頭の数字は不可）。新しく作るモノから適用されます。

Skeletal Meshをmesh componentにするプロジェクト設定もあります。新規プロジェクトは既定でONで、一度ONにすると戻せません。ONにするとassetの名前が`SK_X_asset`になり、`SK_X`を渡していたコードは3509になります。今あるプロジェクトは、ONにしなければ影響ありません。

ジェネレーターだけの`first{X : Xs}`は、失敗する可能性がある式になりました。`set`の右辺とmapリテラルのキーには置けず3502になるので、先に定数へ入れてください。

`sight_detector_component.HalfAngle`の上限は、`pi/2`から`pi`になりました。`pi/2`より大きい値を入れていたコンテンツは、以前は丸められていましたが、今はそのまま効いて視野が広がります。`hearing_emitter_component.ParticipatesInBroadphase`は子クラスから見えなくなりました。

Perceptionのイベントの`DetectedEntity`は`entity_handle`なので、`Event.DetectedEntity.GetEntity[]`でentityを取ります。`GetRepresentedEntity`を上書きしている場合は、戻り値を`entity_handle`にして`MakeEntityHandle(Target)`で包んであげます。検出器の`GetCurrentData`は無くなったので、イベントの`Detector`ハンドルに`GetCurrentSightData[Event.Emitter]`のように聞きます。

Scene Graph AnimationをONにしていたプロジェクトは、公開するにはOFFにして「Use Skeletal Meshes as Mesh Components」をONにします。

### 7. v44.10で影響するもの
`<predicts>`・`timeline`・`timer`は、digestとビルドで確認しています。ほかはv44.10のリリースノートの内容で、実機ではまだ確認していません。

| 変更 | 内容 | 対応 |
|---|---|---|
| `<predicts>`が使用可能 | メンバー関数に付けるとクライアントで即時に動き、サーバーが同じ関数を動かして確定。公平さに関わる処理は`dictate:`ブロック。`creative_device`には`@predicts_compatible`を追加（実行時の挙動は未検証） | 書き方と3512 → [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |
| `timeline`クラス（`@experimental`） | `AddElement` / `Update` / `End`。要素は点と区間 | → [TimerAndPlayable](TimerAndPlayable.md)の7。公開する島では使えない前提 |
| `timer`の追加 | `GetRemainingSeconds()`、`MakeSecondsEvent` / `MakeIntervalEvent`（後の2つは`@experimental`） | → [TimerAndPlayable](TimerAndPlayable.md)の6 |
| 永続データの読み込み失敗 | 保存済みレコードのデシリアライズに失敗すると、プレイヤーの参加も失敗 | 型を壊す変更をしない（→ [SaveDataPatterns](SaveDataPatterns.md)の9） |
| NPC動作API | `npc_actions_component`を通してNPCをScene Graphの一部として扱う形。`navigable`（digestの名前は`navigatable`）・`focus_interface`・`fort_leashable`のドライバーは廃止（digestには宣言が残存） | → [04_Gameplay_Platform/NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md) |
| 省略可能な`<override>` | falseにして外したcomponentがentityに残り、2つ目のインスタンスを置くとクラッシュする不具合を修正 | 回避策があれば外せる可能性あり |
| `Array.find`など | 一致する要素を全部集めるのをやめ、最初の1件だけ取る形になって高速化 | 挙動は同じ |
| Verse Insights | ネイティブ呼び出しの追跡とサイズ表示の不具合を修正 | なし |
| 保持アイテムテンプレート | 実行時にVerseで変えると名前・アイコン・メッシュが失われる不具合（v44.00）を修正 | 回避策があれば外せる可能性あり |
| Force Mind Trickの削除（v44.00で実施） | `WID_BrinePot_MT`、`ForcePowerTrick_Weapon_V1`、`ForcePowerTrick_LightsaberAugment_V1` | 参照を削除 |
| アニメーションシーケンスのクックエラー | セッション開始に失敗する不具合を修正 | なし |

## やりがちな失敗
更新後のエラーを1ファイルずつ手で直すより、パスの置換は一括でやりましょう。standaloneの型チェッカーがOKでも、3588 / 3518は出ないので、「新版で壊れない」とは言えません。

旧いバージョン向けの回避策（option型`@editable`の回避など）を、そのまま残し続けないようにしてください。

## 確認したこと
- ビルドで確認（v43.00）: 2の表で「ビルドで確認」とした所、Progressionのエラー10件、Scene Graphカメラの3506。4の手順でweak_mapの上限の数え方も確かめました。
- 確認済み（v43.00）: 2の表で「確認済み」とした実機の挙動、2-2の`objective.Complete`と`progress_objective`の挙動、4の差分の取り方。
- ビルドで確認（v43.10）: 5の移行手順とカメラのエラー。
- ビルドで確認（v44.00）: 6-1の表。
- digestの宣言: 6-2の内容。
- 確認済み（v44.10。digestとビルド）: 7の`<predicts>`・`timeline`・`timer`。
- 公式ドキュメント: 3の内容、6-3と7の残りのリリースノート。
- 片側だけ確認: このページ全体の確かさ。行ごとの印に従ってください。
- 未検証: v43の`clock`を自作できないこと（digestの読み）、カメラの旧い定数の対応、interactableと名前解決の変更、7のうちリリースノートだけの項目（実機）と`<predicts>`の実行時の挙動。

## 関連
- [CompileErrorCodes](CompileErrorCodes.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [PublishCompatibilityRules](PublishCompatibilityRules.md)
- [SpatialMathTypes](SpatialMathTypes.md)
- [WeakMapScopes](WeakMapScopes.md)
- [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)
- [`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
