# 01 Verse 言語 — 目次

Verse 言語の仕様とハマりどころ。各ページの冒頭に、要約と対象の UEFN のバージョンがある。エラー番号から探すときは [コンパイルエラー番号と回避策](CompileErrorCodes.md) から。

## 失敗・トランザクション・エフェクト
- [失敗コンテキストでのロールバック](FailableRollback.md)（if 条件・not の中で副作用を呼ばない）
- [トランザクションによる一括更新](AtomicTransactions.md)（消費と付与をまとめて確定）
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)（エラー 3512 の回避）
- [`<localizes>`メッセージの作り方と制約](LocalizedMessages.md)
- [失敗する可能性がある式の定番の書き方](FailableIdioms.md)（logic 化・デフォルト値・map 操作・変化検知）
- [成否と理由の返し方](OutcomeTypes.md)（logic より result / enum / option）

## 構文・値・型
- [制御構文の落とし穴](ControlFlowPitfalls.md)（if で定義した変数のスコープ・case の網羅・for と loop）
- [比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)（コンパイルは通るが常に失敗する式）
- [値と参照・可変性・コンテナ](MutabilityAndContainers.md)（配列 / map / option / タプル）の規則
- [オーバーロードの規則](OverloadRules.md)（区別できない型の組み合わせ）
- [2系統のSpatialMath](SpatialMathTypes.md)（/UnrealEngine.com/Temporary と /Verse.org）の変換

## クラス・型・名前
- [クラスの初期化](ClassInitialization.md)（フィールドの初期化式・block・アーキタイプ・コンストラクタ）
- [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md)
- [クラス・型の設計](ClassAndTypeDesign.md)（castable キー、concrete、テンプレートメソッド、継承の制約）
- [アクセス指定子](AccessSpecifiers.md)（デフォルトは internal・読み書きの分離・途中のモジュールの公開）
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
- [公開後の互換性の規則](PublishCompatibilityRules.md)（削除・改名・エフェクト・指定子）

## 並行処理・イベント
- [並行処理の規則](ConcurrencyRules.md)（race / rush / sync / branch / spawn とキャンセル）
- [race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)
- [eventとtaskの意味](EventAndTaskSemantics.md)（Signal はためておかれない）
- [自前eventの待ち方](CustomEventsAndAwaitLoops.md)（Await ループと v43 の Subscribe）とsuspends でないハンドラからのつなぎ方
- [Subscribeのcancelable管理](SubscriptionLifecycle.md)（二重サブスクライブの防止）
- [spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)
- [deferによる後片付けの一元化](DeferCleanup.md)
- [同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)
- [timerとplayable](TimerAndPlayable.md)（v43 の標準タイマーと再生インターフェース）

## 永続化（セーブデータ）
- [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)
- [persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)
- [weak_mapのキー選び](WeakMapScopes.md)（player は永続、session は実行時）

## ビルド・規約・API・バージョンの移行
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)（早見表）
- [実行時の症状から引く早見表](RuntimeSymptoms.md)（値が変わらない・イベントが来ない・処理が止まる）
- [Verseコーディング規約](CodingConventions.md)（チェック項目）
- [Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)
- [UEFNバージョン更新時のVerse API移行](VersionMigration.md)
- [Verseの書き方ごとの処理時間](VersePerformancePatterns.md)（VerseVM / BPVM の実測）
- [BPVMとVerseVM](VerseVmAndBpvm.md)（Verse の 2 つの実行環境の違い）
