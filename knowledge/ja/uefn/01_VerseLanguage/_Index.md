# 01 Verse 言語 — 目次

Verse 言語の仕様とハマりどころ。各ページの冒頭に、要約と対象の UEFN の版がある。エラー番号から探すときは [CompileErrorCodes](CompileErrorCodes.md) から。

## 失敗・トランザクション・エフェクト
- [FailableRollback](FailableRollback.md) — 失敗コンテキストでのロールバック（if 条件・not の中で副作用を呼ばない）
- [AtomicTransactions](AtomicTransactions.md) — トランザクションによる原子的な更新（消費＋付与を一括で確定）
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) — エフェクト指定子と no_rollback（エラー 3512 の回避）
- [LocalizedMessages](LocalizedMessages.md) — `<localizes>` メッセージの作り方と制約
- [FailableIdioms](FailableIdioms.md) — 失敗式の小さなイディオム（logic 化・デフォルト値・map 操作・変化検知）
- [OutcomeTypes](OutcomeTypes.md) — 成否と理由の返し方（logic より result / enum / option）

## 構文・値・型
- [ControlFlowPitfalls](ControlFlowPitfalls.md) — 制御構文の落とし穴（束縛のスコープ・case の網羅・for と loop）
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md) — 比較・数値・文字列の落とし穴（コンパイルは通るが常に失敗する式）
- [MutabilityAndContainers](MutabilityAndContainers.md) — 値と参照・可変性・コンテナ（配列 / map / option / タプル）の規則
- [OverloadRules](OverloadRules.md) — オーバーロードの規則（区別できない型の組み合わせ）
- [SpatialMathTypes](SpatialMathTypes.md) — 2系統の SpatialMath（/UnrealEngine.com/Temporary と /Verse.org）の変換

## クラス・型・名前
- [ClassInitialization](ClassInitialization.md) — クラスの初期化（フィールドの初期化式・block・アーキタイプ・コンストラクタ）
- [InheritanceAndOverride](InheritanceAndOverride.md) — 継承・override・super・シャドーイングの規則
- [ClassAndTypeDesign](ClassAndTypeDesign.md) — クラス・型の設計（castable キー、concrete、テンプレートメソッド、継承の制約）
- [AccessSpecifiers](AccessSpecifiers.md) — アクセス指定子（デフォルトは internal・読み書きの分離・経路全体の可視性）
- [NameResolutionAndModules](NameResolutionAndModules.md) — 名前衝突・モジュール公開・ファイル名の一意性
- [PublishCompatibilityRules](PublishCompatibilityRules.md) — 公開後の互換性の規則（削除・改名・エフェクト・指定子）

## 並行処理・イベント
- [ConcurrencyRules](ConcurrencyRules.md) — 並行処理の規則（race / rush / sync / branch / spawn とキャンセル）
- [RaceSyncBranch](RaceSyncBranch.md) — race / sync / branch の使い方とハマりどころ
- [EventAndTaskSemantics](EventAndTaskSemantics.md) — event と task の意味（Signal はキューされない）
- [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) — 自前 event の待ち方（Await ループと v43 の Subscribe）と非 suspends ハンドラからの橋渡し
- [SubscriptionLifecycle](SubscriptionLifecycle.md) — Subscribe の cancelable 管理（二重サブスクライブの防止）
- [SpawnGenerationGuard](SpawnGenerationGuard.md) — spawn した遅延処理を世代番号で無効化する
- [DeferCleanup](DeferCleanup.md) — defer による後片付けの一元化
- [FrameTimingAndSleep](FrameTimingAndSleep.md) — 同フレームの処理順と Sleep の使い分け
- [TimerAndPlayable](TimerAndPlayable.md) — timer と playable（v43 の標準タイマーと再生インターフェース）

## 永続化（セーブデータ）
- [SaveDataPatterns](SaveDataPatterns.md) — セーブデータ（persistable）の読み書きとスキーマ変更
- [PersistableTypeRules](PersistableTypeRules.md) — persistable 型の要件とスキーマ変更の規則
- [WeakMapScopes](WeakMapScopes.md) — weak_map のキー選び（player は永続、session は実行時）

## ビルド・規約・API・版の移行
- [CompileErrorCodes](CompileErrorCodes.md) — コンパイルエラー番号と回避策（早見表）
- [RuntimeSymptoms](RuntimeSymptoms.md) — 実行時の症状から引く早見表（値が変わらない・イベントが来ない・処理が止まる）
- [CodingConventions](CodingConventions.md) — Verse コーディング規約（チェック項目）
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md) — Verse から呼ぶ API の挙動のハマりどころ
- [VersionMigration](VersionMigration.md) — UEFN バージョン更新時の Verse API 移行
- [VersePerformancePatterns](VersePerformancePatterns.md) — Verse の書き方ごとの処理時間（VerseVM / BPVM の実測）
- [VerseVmAndBpvm](VerseVmAndBpvm.md) — BPVM と VerseVM（Verse の 2 つの実行系の違い）
