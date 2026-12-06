# UEFN バージョン更新時の Verse API 移行

> 要約: 古いプロジェクトを新バージョンで開いたときに機械的に必要になった Verse 側の変更（using パス、`<concrete>` 必須化）と、v43・v44 の言語・ライブラリ変更のうち Verse コードに影響するもの（digest 差分・リリースノート・実機ビルドで確認したもの）。バージョンを上げるときのチェックリストとして使う。v44.00 の分は 6 章。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（行ごとの印に従う。ビルドで確かめたのは 6-1 など一部）

## 問題 / 背景
- モジュールパスの移動や、クラス修飾子の要求の変化で、全ファイルにビルドエラーが出る。
- 改行コードが CRLF → LF に変わっていた（差分比較で全行差分に見える）。

## 解決策

### 1. 37.50 → 42.40 で必要だった変更
| 変更前 | 変更後 |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }`（v43.00 digest では旧モジュール全体が新モジュールへの `@deprecated` の別名。`ConsumeEntitlement` など 17 件。パスの置換だけで通る） |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)`（`?concrete_subtype(entitlement_offer)` の @editable に渡すため） |

差分を取るときは `diff --strip-trailing-cr`。

### 2. v43.00 で Verse コードに影響するもの
根拠は v42.40 → v43.00 の digest 差分（API の正本）とリリースノート、実機での検証。実機・ビルドで確かめたものは「確認済み（v43.00）」「ビルドで確認（v43.00）」と書く。それ以外は 未検証（v43 以降で変わった可能性）。

#### 2-1. 汎用 API・言語
| 変更 | 内容 | 対応 |
|---|---|---|
| `event` の購読 | `event(t)` が `listenable(t)` を継承し、`Subscribe(Callback(:t):void)<transacts>:cancelable` が追加（`@available{MinUploadedAtFNVersion := 4300}`）。`event(int)` / `event()` の Subscribe と `listenable(int)` への代入はビルドで確認（v43.00）。実行時にコールバックが呼ばれ、Cancel 後は呼ばれない（確認済み（v43.00）） | Await ループはそのまま使える。購読するなら cancelable を保持（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)、[SubscriptionLifecycle](SubscriptionLifecycle.md)） |
| `MakeProxyListenable` / `proxy_listenable` | `MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)`。中身を隠して Signal させない。proxy の Await / Subscribe は、元に Signal した値を元への直接の購読と同じタイミングで受け取る（確認済み（v43.00）） | 公開イベントは「非公開 event ＋ 公開 listenable」で出す（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) の 3） |
| `agent_group.AddMember` / `RemoveMember` | 戻り値が `result(comparable, …_error)` → `result(void, …_error)`。リリースノートに記載なし | **戻り値を変数に受けるだけ、または `GetSuccess[]` で成否を見るだけの書き方なら直さなくてよい**（ビルドで確認（v43.00））。成功値を `comparable` として使っていた場合だけ直す |
| `tag_view` / `GetTags` | `tag_view` と `creative_object_interface.GetTags()` に `@deprecated`（移行先は `has_tags`）。`tag_search_criteria` も非推奨 | 警告が出る。entity / creative object の `has_tags`（`ContainsTag[型]` など）か `FindCreativeObjectsWithTag(型)` へ |
| 配列の `Last[]` | `(Input:[]t).Last()<computes><decides>:t`（空なら失敗）と `Last(OffsetFromLast:int)`（`Length <= OffsetFromLast` か負で失敗）。`@available{4300}`。`[1,2,3].Last[]`=3、`Last[1]`=2、空配列と `Last[3]` は失敗（確認済み（v43.00）） | 自作の `Last` 拡張と衝突しないか確認（→ [NameResolutionAndModules](NameResolutionAndModules.md)） |
| `clock` / `SecondsSinceEpochClock` | `clock := interface<computes><epic_internal>`、メソッドは `GetSeconds()<reads>:float` だけ。`SecondsSinceEpochClock:clock` は Unix 秒で、`GetSecondsSinceEpoch()` と同じ値（確認済み（v43.00）） | clock は `<epic_internal>` なので自作で実装しない前提で書く（未検証。digest の宣言からの読み）。経過時間は `GetSimulationElapsedTime()` |
| `timer`（`@experimental`） | `timer := class(clock, playable)`。`@editable ReferenceClock:clock`、`@editable var PlayRate / StartSeconds / EndSeconds:float`、`SetSeconds(NewSeconds:float):void`、`GetSeconds<override><final>()<reads>:float`。`ReferenceClock := SecondsSinceEpochClock` で作れ、終点で `StopEvent(Finished)`、Stop で開始値に戻る（確認済み（v43.00）） | 使い方と挙動 → [TimerAndPlayable](TimerAndPlayable.md)。BuildAll で 2304 は出ない（確認済み（v43.00））が、公開時の扱いは v43.00 時点で未確認 |
| `playable`（`@experimental`） | `Play()` / `Pause()` / `Resume()` / `Stop()`（すべて `:void`、指定子なし）、`var<protected> IsPlaying<public>` / `IsPaused<public>:logic`、`PlayEvent` / `PauseEvent` / `ResumeEvent:listenable()`、`StopEvent:listenable(playable_stop_reason)`。実装側は `<protected>` の `SignalablePlayEvent` などを Signal する。自作クラスで実装でき、購読側に届く（確認済み（v43.00）） | `playable_stop_reason` は `enum<open>`（Explicit / Finished）なので case に `_` を書く（→ [TimerAndPlayable](TimerAndPlayable.md) の 4） |
| `awaitable` | `<native>` が外れただけ（使い方は変わらない） | なし |
| `timeline_element.Order` | `/Verse.org/Timeline` の要素に `@editable Order:rational`。Begin / Update は昇順、End は降順（digest の宣言） | → [TimerAndPlayable](TimerAndPlayable.md) の 5 |
| `Diagnostics.export_metadata` | `<epic_internal>` の attribute。自作コードに `@export_metadata` を書くと 3593（ビルドで確認（v43.00）） | 使わない |
| Items / Weapons の entity クラス | 既存の約 1400 クラスから `<final>` が外れた（新規追加ではない）。Verse で継承して `AddEntities` できる（確認済み（v43.00）） | 継承しても武器の component が付くとは限らない（→ [ClassAndTypeDesign](ClassAndTypeDesign.md) の 6） |
| フィールド初期化での参照 | 前に宣言した `<final>` で非 `@editable` のフィールドを初期化式で参照できる | → [ClassInitialization](ClassInitialization.md) |
| persistent var の上限 | **プロジェクト全体で 6 個**、クラス以外の値の weak_map は 3 個まで（3502）。リリースノートの「1モジュールあたり 4 → 6」はモジュール単位と読めて誤解を招く（ビルドで確認（v43.00）） | → [WeakMapScopes](WeakMapScopes.md) の 5 |

#### 2-2. 他カテゴリの変更（一言だけ。詳細は各カテゴリ）
- **Progression**: API が再設計された。`quest` が `objective` のサブクラスになり、`quest_objective` / `progress_quest_objective` が削除、`JoinQuest` / `AbandonQuest` は `quest.Join` / `quest.Abandon` へ移った。v42 の API で書いたコードは**コンパイルエラーになる**（ビルドで確認（v43.00）、10件）。内訳: `progress_quest_objective` が 3506（Unknown identifier）、`fort_quest_collection.JoinQuest` が 3506（Unknown member）、basic_quest の派生に Name / Description / ShortDescription / Icon が無い（3506）、クエスト生成時に `Collection` の初期化が要る（3600）、`set Quest.Rewards` が 3509。entitlement 報酬の生成は通る。quest の Join 系は `result(void, []quest_error)` を返す（→ [OutcomeTypes](OutcomeTypes.md)）。実機では、`objective.Complete` は 2 回目も ok を返して `OnComplete` がもう一度呼ばれ（冪等でない）、Activate していなくても通る。`progress_objective` は Activate していなくても RequiredProgress に届くと Complete になる（確認済み（v43.00））。完了処理は自分で 1 回に絞る。クエストの設計は 04_Gameplay_Platform のページを参照。
- **Scene Graph カメラ**: `FieldOfViewDegrees` と `GlobalModifierPosition` / `VisualModifierPosition` は 3506 になり、`FieldOfView` への代入と `Pre/Post/PresentationCameraModifiers` はビルドが通る（ビルドで確認（v43.00））。単位は v43 digest の `FieldOfView` のコメントで**ラジアン**（16:9 基準の水平画角、Hor+）と明記されているので、度の値はラジアンに直す。旧位置定数は `AddModifier` だけでなく `AddCamera[Camera, GlobalModifierPosition]` の優先度引数に渡していた箇所も直す。**旧位置定数と Pre / Post / Presentation の対応は未検証（v43 以降で変わった可能性）**。詳細は [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md) の 4。
- **AI**: `navigatable` / `focus_interface` / `fort_leashable` が非推奨（移行先は `npc_actions_component` / `guard_actions_component`）。
- **interactable**: `OnStarted` が長押し開始時に呼ばれる（リリースノートの破壊的変更）→ 完了時処理は `SucceededEvent` へ（未検証（v43 以降で変わった可能性））。`interactable_duration` の `InteractDuration` / `MaxSimultaneousInteractors` から `@editable` が外れた。
- **名前解決**: リフレクトされたアセットを持つモジュールがプロジェクト全体から見える、Verse マテリアルの継承で修飾付きメンバーアクセスが unknown member / 同名拡張メソッドが衝突（いずれもリリースノートの破壊的変更。未検証（v43 以降で変わった可能性））→ [NameResolutionAndModules](NameResolutionAndModules.md)。

### 3. 言語バージョンでの非推奨（公式ドキュメント）
非推奨の書き方は保存時の警告として出て、言語バージョンを上げたときにエラーになる。Version 1 で非推奨: `set` の中の失敗し得る式、区切りを混ぜた暗黙のブロック、識別子 `local`（→ [PublishCompatibilityRules](PublishCompatibilityRules.md)）。また、標準ライブラリへの名前の追加だけでも既存コードが名前衝突でビルドできなくなることがある。

### 4. 新バージョンの API 差分を自分で取る・確かめる（確認済み（v43.00））
- **digest はローカルにある。** 公開リポジトリの更新を待たなくてよい。`%LOCALAPPDATA%\UnrealEditorFortnite\Saved\VerseProject\<プロジェクト>\Digests\BuiltIn\{Fortnite,UnrealEngine,Verse}` に、そのプロジェクトを**最後にビルドした版**の `*.digest.verse` が残る。
  - アップデート後に一度 Verse ビルドしてからコピーすれば、新版を保存できる。
  - 古い版は、まだ新版でビルドしていない別プロジェクトのキャッシュから拾える。どのプロジェクトが同じ版かは digest のハッシュ（`md5sum */Digests/BuiltIn/*/*.digest.verse | sort`）で見分ける。
  - インストール先にある Fortnite 側の JSON も一緒に保存しておくと、比較の材料になる。
- **差分は行単位ではなく宣言単位で取る。** digest.verse はプロジェクトごとにクラスの並び順が違うので、行 diff だと数千行のノイズになる。(モジュールパス, 名前) をキーに宣言を比べる。同じ書き換えが大量に出るもの（例: 武器クラス千件以上の `<final>` 削除）は 1 行にまとめると読める。名前を取り出す正規表現は `var<private> X` のような指定子付き `var` も拾う（先頭に `(?:var(?:<[^>]*>)?\s+)?`）。
- **リリースノートの主張はビルドで確かめる。** 検証用プロジェクトに項目ごとの小さな .verse（例: `<確認用フォルダ>/CheckNN_<内容>.verse`）を MCP の `SolarisEditor.VerseSourceEditorSubsystem.WriteFile` で置き、同じツールセットの `BuildAll` の診断（severity / code / message / filePath / span）を記録する → ソースごと保存する → プロジェクトからは削除して、再ビルドでエラー 0 件に戻ったことを確かめる。v43.00 ではこの方法で、weak_map の上限がノートの記述（モジュール単位）と違いプロジェクト全体で数えられることが分かった（[WeakMapScopes](WeakMapScopes.md) の 5）。v43.12 まで、Verse ファイルの書き込み・ビルドの MCP ツールセットは `VerseToolset.VerseToolset`（WriteFile / BuildAll）だった。
- 最初のビルドでは構文エラー 1 件が他のエラーを隠すことがある。直して再ビルドし、全部のエラーを見てから結論を出す（[CompileErrorCodes](CompileErrorCodes.md)）。
- 確認用フォルダの名前は英字で始める（数字で始めると 3005。[NameResolutionAndModules](NameResolutionAndModules.md) の 7）。

### 5. v43.10〜v43.12 で Verse コードに影響したもの（ビルドで確認（v43.10））
- Scene Graph のカメラ部品 `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` が `epic_internal` になり（3593）、`AddModifier` の引数が `modifier(camera_state)` 1 つに変わった（3509）。カメラ側の対応は、カメラ関連のページ（[`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md) など）を見る。
- 実験的な API が一括で使えなくなった版の移行手順（ビルドで確認（v43.10））: (1) digest の `@experimental` の宣言（230 件）を機械的に拾い、全 `.verse` と突き合わせて使用箇所を洗い出す（同名の自作変数の誤検出を除く）。(2) 配置済みの component が保存時に外れないよう、クラス・`@editable`・enum は残して中身だけコメントアウトする（→ [PublishCompatibilityRules](PublishCompatibilityRules.md) の 7）。(3) レベルと prefab の全 entity で該当 component が 0 件かを読んで確かめ、BuildAll が 0 件になることを確かめる。
- v43.00 以降、他の人の修正との競合マーカー（`<<<<<<<` / `>>>>>>>`）がファイルに残るとビルドできなくなる。呼び出し側まで直してある側を採用し、自分の修正は捨てる。バックアップは遅れて終わったコピーで上書きされることがあるので、元の版はリビジョン管理の履歴を信用する。

### 6. v44.00 で Verse コードに影響するもの
根拠は v43.12 → v44.00 の digest 差分とリリースノート、v44.00 のビルド。確度を行ごとに書く。

#### 6-1. ビルドが壊れるもの（ビルドで確認（v44.00））
| 変更 | 症状 | 対応 |
|---|---|---|
| `/Verse.org/SceneGraph` に `UI` モジュールが入った | 自分の `UI` フォルダ（モジュール）を参照するファイルで `using { /Verse.org/SceneGraph }` もしていると 3588（v43.12 まではならなかった） | `using { Parent.UI.Sub }` のように親から書くか完全修飾（→ [NameResolutionAndModules](NameResolutionAndModules.md) の 9） |
| `vector2` / `vector2i` が `/UnrealEngine.com/Temporary/UI` へ移った | UI と `Temporary/SpatialMath` を両方 using したファイルで vector2 の関数・演算子が 3518（v43.12 まではならなかった） | 片方の using を外すか修飾（→ [SpatialMathTypes](SpatialMathTypes.md) の 8） |
| 削除: `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | 3506 | v44.00 時点では代わりは無い（リリースノートでは、いずれ戻るかもしれないとしている） |
| 削除: `fort_skydive_component` の `TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`（と Set） | 3506（Unknown member） | `FreeFall*` と `Diving*` の 2 系統（例 `FreeFallTerminalVelocity`、`DivingMaxLateralSpeed`）へ |
| 削除: `weighted_loot_pool.Options` | 3506 | `AddOption` / `GetOptions` / `RemoveOption` |

- 2 つの衝突（3588 の `UI`、3518 の vector2）は、ダイジェストを読むだけの standalone 型チェッカーでは検出できない。新版に上げたら、必ず UEFN の BuildAll で全ファイルをビルドする。

#### 6-2. digest（v44.00）で見えるもの（digest の宣言。ビルドでは試していない）
| 変更 | 内容 | 対応 |
|---|---|---|
| `fort_locomotion_component.SprintSpeed` 削除 | スプリントは新しい `fort_sprint_component` へ。`JogSpeed` と後退・横移動の速度倍率が追加。`RunSpeed` の説明は「前進の速度」に変わった | 使っていたら書き換える（04_Gameplay_Platform の移動の項） |
| `fort_crouch_component.CrouchSpeed` 削除 | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | 同上 |
| `health_component.HealthPools`（@editable）削除 | プールはコードで `AddHealthPool` などで設定する。配置済み entity に保存されていた値は捨てられる（リリースノート） | 初期化でプールを足す |
| `health_adjustment_context.Contributors` | `Participants` に名前変更 | 置換 |
| `basic_lootable_component.SourceLootPools` 削除 | `AddLootPool` / `GetLootPools` / `RemoveLootPool` | 同上 |
| Perception | `Get{Current}{Sight,Hearing,Touch}Data` 削除。イベントの `Detector` / `DetectedEntity` などが handle 型（`entity_handle` など）に | handle から `GetEntity[]` で取り出す。`MakeEntityHandle(entity)` が追加（`@experimental`） |
| カメラ | `FarClippingPlaneDistance` 削除、`NearClippingPlaneDistance` が `?float` に | カメラのページ（[03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)）を参照 |
| `@experimental` が外れた | Scene Graph カメラ一式、HealthPipeline 一式、`fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`、`modifier` / `modifier_stack` | 公開できる（リリースノート）→ [PublishCompatibilityRules](PublishCompatibilityRules.md) |
| `/Verse.org/SpatialMath` 版の多重定義 | `TeleportTo`、`agent.Respawn(transform)`、`GetGlobalViewTransform`、`keyframe_delta.DeltaTransform` | 変換せずに渡せる（→ [SpatialMathTypes](SpatialMathTypes.md) の 1） |
| `entity` が `origin` を実装、`(entity).IsInScene[]` | `@available{4400}` | → [`RuntimeEntityConstruction.md`](../02_SceneGraphDesign/RuntimeEntityConstruction.md) |

#### 6-3. リリースノート（v44.00）だけのもの
- `/UnrealEngine.com/Temporary/SpatialMath` は非推奨。リリースノートでは 45.00 から警告が出るとしている（→ [SpatialMathTypes](SpatialMathTypes.md) の 5）。
- component の付け替え（構築した entity 以外への `AddComponents`、entity 間の移動）は 44.00 ではエラーログ（`LogEntity: Error`）だけ。リリースノートでは将来禁止するとしている（→ [`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。
- entity / prefab の名前は Verse の識別子の規則に従う（空白・先頭の数字は不可）。新しく作るものから適用。
- Skeletal Mesh を mesh component にするプロジェクト設定（新規プロジェクトは既定で ON、一度 ON にすると戻せない）。ON にすると asset の名前が `SK_X_asset` になり、`SK_X` を渡していたコードは 3509 になる。既存プロジェクトは ON にしなければ影響しない。

## アンチパターン
- バージョン更新後のエラーを1ファイルずつ手で直す（パス置換は一括で）。
- standalone の型チェッカーが OK だったことだけで「新版で壊れない」と判断する（v44.00 の 3588 / 3518 は出ない）。
- 旧バージョン向けの回避策（例: option 型 @editable の回避）をそのまま残し続ける。

## 関連
- [CompileErrorCodes](CompileErrorCodes.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [PublishCompatibilityRules](PublishCompatibilityRules.md)
- [SpatialMathTypes](SpatialMathTypes.md)
- [WeakMapScopes](WeakMapScopes.md)
- [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)
- [`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
