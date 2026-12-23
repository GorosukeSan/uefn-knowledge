# Scene Graph を MCP / Python から編集する（SceneGraphEditorSubsystem、UE6）

> 要約: UE6のScene GraphをAIツールやPythonから編集したい人向けです。座標の軸がVerseと違う、プレハブは`ApplyPrefabEdits`まで反映されない、などの注意点をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

`SceneGraphEditorSubsystem`を使うと、entityやプレハブの作成・変更・調査を、MCPやPythonから操作できます。MCPのツールセット名は`EntityEditor.SceneGraphEditorSubsystem`です。

ツールの公開は、コンソール変数の`SceneGraphEditorSubsystem.EnableToolset`（既定で有効）で切り替えます。無効にしても、Pythonからは呼べます。

## 用意されているツール

| 分類 | ツール |
|---|---|
| 作成・追加 | `CreateEntity`、`AddComponent`、`CreatePrefab`、`CreatePrefabFromEntities` |
| 変更 | `SetEntityTransform`、`ReparentEntity`、`RenameEntity`、`ReplaceEntity` |
| 削除 | `RemoveComponent`、`DeleteEntity` |
| プレハブ | `ApplyPrefabEdits`、`ResetPrefabInstance`、`BreakPrefabInstance` |
| 調査 | `DescribeWorld`、`ListEntities`、`GetComponents`、`GetEntityTransform`、`ListEntityClasses`、`ListComponentClasses`、`ListPrefabs`、`GetPrefab`、`DescribePrefab`、`GetPrefabOverrides`、`DescribeArchetypeChain` |

## 基本の流れ

1. `ListComponentClasses`でクラスのパスを確かめます。
2. `CreateEntity`でエンティティを作って、戻り値のハンドルを控えます。
3. `AddComponent`でコンポーネントを足します。
4. 値を変えるときは、`ObjectToolset`の`GetProperties` / `SetProperties`にハンドルを渡します。
5. レベルを保存して、PIEで動きを確かめます。

このサブシステムはプロパティを読み書きしないので、4だけ別のツールを使うわけです。具体的な引数は[ProjectSetup](ProjectSetup.md)にあります。エディタワールドではVerseの`OnBeginSimulation`が動かないので、動きはPIEで見てください。

## 座標に注意

座標は**XYZ（前・右・上、cm）**です。Verseやエディタ表示のLUFとは、軸が違います。

また、`CreateEntity`に親を渡しても、transformは**ワールド**で指定します。`GetEntityTransform`は、transform_componentが無ければ親の値を返します。

## 失敗とUndo

失敗はツールの例外として返ってきます。ただし、C++から直接呼ぶと例外にならず、成功したように見えてしまいます。

書き込みは1回ずつUndoできます。`CreatePrefab`、`CreatePrefabFromEntities`、`ApplyPrefabEdits`だけは、コンパイルを含むためUndoできません。

`DescribeWorld`の件数制限は出力を絞るだけで、走査の量は変わりません。結果の`CoverageGaps`が空でない場合は、見えていない範囲があります。

## 追加・削除で引っかかる所

ライトの種類を替えるときは、`RemoveComponent` → `AddComponent`の順です。同じキー型の別クラスは、そのまま追加できません。`RemoveComponent`に基底クラスを渡すと派生クラスが外れます（未検証）。

`DeleteEntity`は、根、プレハブのルート、インスタンスが継承しているメンバーを消してくれません。

`ReplaceEntity`は、子・コンポーネント・変更・参照を引き継ぎません。`BreakPrefabInstance`はエンティティを作り直すので、戻り値の新しいハンドルを使ってください。

## プレハブの反映

プレハブの変更は、`ApplyPrefabEdits`を呼ぶまで反映されません。このツールはPIE中は使えず、保存もしてくれません。コンパイルエラーの詳細は、エディタの画面で確認します。

ちなみに、保存していないプレハブは、`DescribePrefab`でVerseの情報が取れません。

## 確認したこと
- 未検証: `RemoveComponent`に基底クラスを渡したときの動き。
- ソースで確認: 上に挙げていない内容。

## 関連

- [ProjectSetup](ProjectSetup.md)
- [Prefab](Prefab.md)
- [uefn: McpEntityAndActorQuirks](../../uefn/05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
