# 05 ツールと AI との作業 — 目次

UEFN の MCP・Python によるエディタ自動化、ビルド・保存・リビジョン管理の安全手順、AI と一緒に作るときの進め方。何で自動化するか迷ったら [自動化の判断順](AutomationDecisionPolicy.md)、MCP で何ができるかは [MCPでできること / できないこと](McpCapabilityMatrix.md) から。

## 自動化の選び方・安全
- [自動化の判断順](AutomationDecisionPolicy.md)（MCP → UEFN Python → 人のエディタ作業）
- [自動化ツール・GUIを作るときの安全規則](AutomationToolSecurity.md)

## MCP
- [MCPでできること / できないこと](McpCapabilityMatrix.md)（一覧表）
- [UEFN MCPの接続と呼び出しの安全則](McpConnectionAndCallSafety.md)
- [MCP書き込みの検証](McpWriteVerification.md)（読み戻し・遅延再読・保存確認）
- [MCPツールの読み書きで誤解しやすい挙動](McpToolBehaviorQuirksV43.md)（v43.00〜v43.12 の追加分）
- [MCPのentity / アクタ / アセット操作の癖](McpEntityAndActorQuirks.md)
- [@editableの型ごとのMCP書き込み可否](McpEditableTypeMatrix.md)（v43.00 実測）
- [MCPで設定できる@editableの設計](McpFriendlyEditableDesign.md)（デバイス参照・配列・入れ子の回避）
- [走行中のセッションをMCPで操作する受け箱](McpInboxForRunningSession.md)（Inbox）方式と、確認の段階
- [Toolset Registryのスキーマを保存してTool名・引数を推測しない](ToolsetRegistrySchemaSnapshot.md)

## MCP で組む・撮る
- [MCPでWidget Blueprint（UMG）を組む手順と落とし穴](McpUmgWidgetWorkflow.md)
- [MCPでNiagaraを組む・撮るときの癖](McpNiagaraAuthoringQuirks.md)
- [MCPの画像取得で配置と見た目を検証する](VisualReviewWithMcpCapture.md)
- [背景透過のアイコンをMCPの撮影で作る](TransparentIconCapture.md)
- [PCGとScene Graph](PcgAndSceneGraph.md)（PCG は見た目、ロジックは別の entity）
- [Canvas（生成AIのカード）をMCPで動かす・生成メッシュを軽くする・UVを整える](McpCanvasCards.md)

## UEFN の Python
- [UEFN Pythonの基本と制約](UefnPythonBasics.md)
- [レベルを変更するPythonスクリプトの型](PythonEditScriptPattern.md)（preview/apply・preflight・単一トランザクション・冪等）
- [UEFN内PythonとMCPのデッドロック回避](PythonMcpDeadlockAvoidance.md)（Tkinter GUI の動かし方）
- [Unreal Pythonのエディタ自動化API](UnrealPythonEditorAutomationApis.md)（サブシステム・アセットレジストリ・AssetTools・Undo・進捗・非同期）とスレッド / GC / 保存の落とし穴
- [Unreal Pythonのリフレクションの対応](UnrealPythonReflectionModel.md)（型・プロパティの読み書き・コンテナ・Python で型を作る）
- [UEFNのPython実行環境](UnrealPythonPluginInternals.md)（sys.path・起動スクリプト・コードを渡す経路・スタブ・unreal モジュールの有無）
- [PythonでSequencerとアニメーションを扱うときの制約と手順](SequencerAndAnimationPython.md)
- [スプレッドシート（CSV）→ JSON → レベル反映パイプライン](CsvToLevelDataPipeline.md)

## ビルド・保存・リビジョン管理
- [Verseビルド・保存・同期の安全手順](VerseBuildAndSaveSafety.md)
- [エラーログの見る場所と文から引く一覧](ErrorLogIndex.md) — エラーログの見る場所と、ログの文から意味・原因・直し方を引く一覧
- [リビジョン管理（Lore）とAI作業の注意点](RevisionControlLoreNotes.md)
- [チェックインが止まる原因](CheckinBlockersAndValidation.md)（他者のチェックアウト・World Partition 検証・未登録ファイル）
- [同期・マージで「Verseのcomponentが全部消えたentity」が届く事故の検出と復旧](StrippedVerseComponentsAfterMerge.md)

## レベルとアセットの整理
- [Verseから参照する仕掛け・entityの命名規則](DeviceNamingConvention.md)
- [エディタ操作の小技](EditorOperationTips.md)（複製・起動オプション・配置・コンテンツブラウザ）
- [エディタの起動パラメータと、UE・UEFN間のアセット移行](EditorLaunchAndMigration.md)
- [Semantic Search](SemanticSearchContentBrowser.md)（Content Browser の AI 検索）
- [別管理のフォルダのアセットをVerseから使う](DesignerAssetModuleExposure.md)（module 宣言で公開、移動しない）
- [レベルに置いた`@editable`の実値を棚卸しして、使われない設定・機能を外す](EditableValueSurveyAndRemoval.md)
- [experimental / 廃止APIをコードとレベルから外す手順](ExperimentalApiRemovalProcedure.md)

## 安全な変更と検証
- [移行・削除・撤回の安全原則](AiSafeChangeAndDeletion.md)
- [実機を使わない検証](LogicVerificationWithoutPlaytest.md)（思考シミュレーション＋エディタ照合＋実機ログ設計）
- [指定子を一番狭くする手順](SpecifierNarrowingWorkflow.md)（まとめて狭め、コンパイラに戻させる）
- [島のメモリ予算・プロファイラ・ストリーミング・描画呼び出し](PerformanceMemoryAndProfiling.md)
- [「Verse VMを使用」の切り替えと、どちらのVMで動いたかの確かめ方](UseVerseVmOption.md)
- [AI生成コードの未検証マーカー運用](AiCodeUnverifiedMarkers.md)（機能 ID・版番号・却下・承認）
- [VS Code拡張でマーカーと判断待ちをレビュー画面にする](AiReviewVsCodeExtension.md)（設計）
- [AI向けプロジェクト文書の構成](AiKnowledgeDocsStructure.md)（指示文書の 3 層・優先順位・レベルの木・クラス頭コメント）
- [AI協働プロジェクトの健全性監査](AiProjectHealthAudit.md)（指標・数え方・読み取り方）
- [AI作業記録の定型](AiWorkRecordFormat.md)（依頼ごとの記録・判断待ち・自己レビュー・引継ぎ Todo）
