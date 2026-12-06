# 自動化の判断順（MCP → UEFN Python → 人のエディタ作業）

> 要約: ある操作を MCP・UEFN 内 Python・人の手作業のどれで行うかを決める順序。自動化の手段を選ぶときの判断の目安として使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（個々の操作の可否は [McpCapabilityMatrix](McpCapabilityMatrix.md)）

## 問題 / 背景
- 同じ操作でも MCP、UEFN 内 Python、人手のどれでもできることがあり、選び方を決めていないと推測でスクリプトを書いて壊す。
- ツール不足を補うために自動化ツールを自作して迂回すると、影響範囲や Undo が見えなくなる。

## 解決策

### 判断順
1. **スキーマを最新化**: Toolset Registry のスキーマ記録を取り直す（UEFN 更新後は必須）。[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)
2. **MCP に型付きツールがあればそれを使う**（影響範囲が明確）。
3. **MCP に無い操作・繰り返し確認・一括読み取り・Outliner 整理・制作支援 GUI は UEFN 内 Python**。
4. **実装前に**スキーマ / Details パネル表示 / 公式資料で対象プロパティを確認する。
5. **挙動が不明なら読み取り専用 Python で先に実測**する。推測で変更処理を書かない。
6. どれでも書けない値は**人のエディタ作業**として一覧化して渡す。ツールを自作して迂回しない。

### 変更作業の前後手順
1. リビジョン管理（Lore / URC）へチェックイン（または退避）。
2. 変更系スクリプトを実行（Python は人が `Tools > Execute Python Script`）。
3. Output Log の固定プレフィックス（例 `[ToolName]`）で結果を確認。
4. Outliner / Details を確認して保存。
5. UEFN Validation を通す。
- スクリプト自体は UEFN 同梱 Python で `py_compile` と JSON 構文検査をしておく。

## アンチパターン
- 不明な挙動を推測で変更スクリプトにする。
- 「MCP にツールが無い」から即座に `.uasset` をファイルとして直接編集する。
- MCP で済む操作に Python を使い、Undo・影響範囲を見えにくくする。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [AutomationToolSecurity](AutomationToolSecurity.md)
