# 05 ツールと AI との作業 — 目次

UEFN の MCP・Python によるエディタ自動化、ビルド・保存・リビジョン管理の安全手順、AI と一緒に作るときの進め方。何で自動化するか迷ったら [AutomationDecisionPolicy](AutomationDecisionPolicy.md)、MCP で何ができるかは [McpCapabilityMatrix](McpCapabilityMatrix.md) から。

## 自動化の選び方・安全
- [AutomationDecisionPolicy](AutomationDecisionPolicy.md) — 自動化の判断順（MCP → UEFN Python → 人のエディタ作業）
- [AutomationToolSecurity](AutomationToolSecurity.md) — 自動化ツール・GUI を作るときの安全規則

## MCP
- [McpCapabilityMatrix](McpCapabilityMatrix.md) — MCP でできること / できないこと（一覧表）
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) — UEFN MCP の接続と呼び出しの安全則
- [McpWriteVerification](McpWriteVerification.md) — MCP 書き込みの検証（読み戻し・遅延再読・保存確認）
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) — MCP ツールの読み書きで誤解しやすい挙動（v43.00〜v43.12 の追加分）
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md) — MCP の entity / アクタ / アセット操作の癖
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md) — @editable の型ごとの MCP 書き込み可否（v43.00 実測）
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md) — MCP で設定できる @editable の設計（デバイス参照・配列・入れ子の回避）
- [McpInboxForRunningSession](McpInboxForRunningSession.md) — 走行中のセッションを MCP で操作する受け箱（Inbox）方式と、確認の段階
- [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md) — Toolset Registry のスキーマを保存して Tool 名・引数を推測しない

## MCP で組む・撮る
- [McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md) — MCP で Widget Blueprint（UMG）を組む手順と落とし穴
- [McpNiagaraAuthoringQuirks](McpNiagaraAuthoringQuirks.md) — MCP で Niagara を組む・撮るときの癖
- [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md) — MCP の画像取得で配置と見た目を検証する
- [TransparentIconCapture](TransparentIconCapture.md) — 背景透過のアイコンを MCP の撮影で作る
- [PcgAndSceneGraph](PcgAndSceneGraph.md) — PCG と Scene Graph（PCG は見た目、ロジックは別の entity）

## UEFN の Python
- [UefnPythonBasics](UefnPythonBasics.md) — UEFN Python の基本と制約
- [PythonEditScriptPattern](PythonEditScriptPattern.md) — レベルを変更する Python スクリプトの型（preview/apply・preflight・単一トランザクション・冪等）
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md) — UEFN 内 Python と MCP のデッドロック回避（Tkinter GUI の動かし方）
- [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) — Unreal Python のエディタ自動化 API（サブシステム・アセットレジストリ・AssetTools・Undo・進捗・非同期）とスレッド / GC / 保存の落とし穴
- [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md) — Unreal Python のリフレクションの対応（型・プロパティの読み書き・コンテナ・Python で型を作る）
- [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) — UEFN の Python 実行環境（sys.path・起動スクリプト・コードを渡す経路・スタブ・unreal モジュールの有無）
- [SequencerAndAnimationPython](SequencerAndAnimationPython.md) — Python で Sequencer とアニメーションを扱うときの制約と手順
- [CsvToLevelDataPipeline](CsvToLevelDataPipeline.md) — スプレッドシート（CSV）→ JSON → レベル反映パイプライン

## ビルド・保存・リビジョン管理
- [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) — Verse ビルド・保存・同期の安全手順
- [RevisionControlLoreNotes](RevisionControlLoreNotes.md) — リビジョン管理（Lore）と AI 作業の注意点
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md) — チェックインが止まる原因（他者のチェックアウト・World Partition 検証・未登録ファイル）
- [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md) — 同期・マージで「Verse の component が全部消えた entity」が届く事故の検出と復旧

## レベルとアセットの整理
- [DeviceNamingConvention](DeviceNamingConvention.md) — Verse から参照する仕掛け・entity の命名規則
- [DesignerAssetModuleExposure](DesignerAssetModuleExposure.md) — 別管理のフォルダのアセットを Verse から使う（module 宣言で公開、移動しない）
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md) — レベルに置いた `@editable` の実値を棚卸しして、使われない設定・機能を外す
- [ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md) — experimental / 廃止 API をコードとレベルから外す手順

## 安全な変更と検証
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) — 移行・削除・撤回の安全原則
- [LogicVerificationWithoutPlaytest](LogicVerificationWithoutPlaytest.md) — 実機を使わない検証（思考シミュレーション＋エディタ照合＋実機ログ設計）
