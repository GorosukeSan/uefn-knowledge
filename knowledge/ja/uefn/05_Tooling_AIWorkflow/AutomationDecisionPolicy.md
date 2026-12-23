# 自動化の判断順（MCP → UEFN Python → 人のエディタ作業）

> 要約: ある操作をMCP、UEFN内Python、手作業のどれでやるか迷ったときの、選ぶ順番です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（個々の操作の可否は [McpCapabilityMatrix](McpCapabilityMatrix.md)）

## はじめに

同じ操作でも、MCP、UEFN内Python、人の手のどれでもできることがあります。選び方を決めていないと、推測でスクリプトを書いて壊してしまいます。ツール不足を補おうと自動化ツールを自作して迂回すると、影響範囲やUndoが見えなくなります。

そこで、次の順番で考えていきます。

## 選ぶ順番

1. **まずスキーマを最新化します**。Toolset Registryのスキーマ記録を取り直してください（UEFN更新後は必須です）。[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)
2. **MCPに型付きツールがあれば、それを使います**。影響範囲がはっきりしているからです。
3. **MCPに無い操作、繰り返しの確認、一括読み取り、Outliner整理、制作支援GUIは、UEFN内Python**を使います。
4. **実装する前に**、スキーマやDetailsパネルの表示、公式資料で対象のプロパティを確認します。
5. **挙動が不明な場合は、読み取り専用のPythonで先に実測**します。推測で変更の処理を書かないでください。
6. どれでも書けない値は、**人のエディタ作業**として一覧にして渡します。ツールを自作して迂回しないようにします。

## 変更するときの手順

1. リビジョン管理（LoreやURC）へチェックイン、または退避します。
2. 変更系のスクリプトを実行します。Pythonは、人が`Tools > Execute Python Script`で実行します。
3. Output Logの固定プレフィックス（例: `[ToolName]`）で結果を確認します。
4. OutlinerとDetailsを確認して保存します。
5. UEFN Validationを通します。

スクリプト自体も、UEFN同梱のPythonで`py_compile`とJSONの構文検査をしておきましょう。

## やってしまいがちなこと

分からない挙動を、推測で変更スクリプトにするのは避けましょう。「MCPにツールが無い」からと、すぐ`.uasset`をファイルとして直接編集するのも同じです。MCPで済む操作にPythonを使うと、Undoや影響範囲が見えにくくなります。

## 確認したこと
- 片側だけ確認: このページの判断順。個々の操作ができるかどうかは、[McpCapabilityMatrix](McpCapabilityMatrix.md)を参照してください。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [AutomationToolSecurity](AutomationToolSecurity.md)
