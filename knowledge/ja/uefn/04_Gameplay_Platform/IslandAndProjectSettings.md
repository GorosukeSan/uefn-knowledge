# 島設定・プロジェクト設定・@editable の実値

> 要約: 設定が効かないときに疑う上位プリセット、Scene Graph 等を使うためのプロジェクト設定、`@editable` の既定値とレベル上の実値のずれ。設定変更が反映されない・仕様と挙動が違うときに読む。v44.00 の Skeletal Mesh の設定（3509）と entity 名の規則もここ。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の項目はリリースノート。節ごとに印を付けた）

## 問題 / 背景
- 島設定の移動プリセットが「Current BR」だと、スプリント/ジャンプのスタミナ消費などの個別設定や、クラスデザイナーの移動系上書きが保存されていても全部無視される。
- コードの `@editable` 既定値を変えても、レベル上で上書きされた値が優先される。デバッグ用の暫定値（例: 最大値を小さくする、回数を大きくする）がレベルに残っていた。
- `@editable` の名前や型を変えると、エディタで設定した値が引き継がれない。

## 解決策

### 1. 設定が効かないときは「上位のプリセット / ロック」を最初に疑う
- 移動・スタミナ系は `locomotionPreset` を Custom にし、他の値は BR 相当に揃えてから個別値を変える。
- v44.00 時点では、Verse にスタミナを直接操作する API は無い（`SprintedEvent` を受けるだけ）。
- デバイスが意図せず起動するときは、Trigger 系の「踏むと反応」や `EnabledOnPhase`（Gameplay Only 等）を確認する。
- チームを用途別に使うなら島設定のチーム数を先に増やす（[TeamsAsIsolationZones](TeamsAsIsolationZones.md)）。

### 2. プロジェクト設定（.uefnproject / .uplugin）
- Scene Graph、カスタムインベントリ、Python、Toolsets を使う場合の experimental 設定: `sceneGraph.bIsSceneGraphSystemAllowed`、`sceneGraphExperimentalFeatures`、`inventory.bIsCustomInventoryAllowed`、`pythonExperimental.bEnablePythonForProject`、`toolsets.bEnableToolsetsForProject`。
- `.uplugin` の `EnableSceneGraph`、`EnableVerseAssetReflection`。
- バージョン管理の除外設定で Intermediate・Saved と生成物を除く。

### 3. `@editable` の実値はレベルから読む
- 仕様確認・バグ調査では、コード既定値ではなく MCP 等で読んだレベル上の値を根拠にする。公開前チェックに「本番値の確定」を入れる。
- 既定値を変えたら、配置済みインスタンスの値も揃えるか実機で確認する。
- 名前・型を変える前に、アセットの中身から旧値を控え、入れ直しを作業項目として残す（単数→配列化で複数の定義の値が消えた例あり）。
- フィールドを削除すると、レベルに残った値は読み込み時に無視され次の保存で消える。
- 新規フィールドはレベルに値が無いので既定値が効く。既定値を安全側（無効）にしておけばレベル作業不要で入れられる。
- 裏返すと、**新しい `@editable` の既定値は既存のすべての配置に効く**（片側だけ確認（v43.10）: 保存ファイルの検索で、既存の配置が値を持たないことを確認）。例: NPC の攻撃に「ダメージまでの時間」を既定 1.0 秒で足すと、従来 0 秒だった全 NPC のダメージとヒット音が 1 秒遅れる。既定値は従来の挙動（0・無効）にする。要件で既定値が決まっているなら、どの配置の挙動が変わるかを調べて報告に書く。
- 実例（片側だけ確認（v43.10））: 数値のコードの既定値を変えても、レベルに置いた component にはエディタで保存された前の値が残っていた。数値を変えるときは MCP でレベル側の値も読み、合わせる（コードの既定値もそろえる）。v43.10 では `EntityToolset.GetComponentProperty` / `SetComponentProperty`、v44.00 では Entity / Prefab の操作が `EntityEditor.SceneGraphEditorSubsystem` に移った（片側だけ確認（v44.00）。個々のツール名は [05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md) 側）。Verse デバイスの `@editable` は `EditorToolset.ObjectToolset.SetProperties`（values は JSON 文字列）。

### 4. 待機とプレイを 1 ラウンドの中でくり返す島の Island Settings（片側だけ確認（v43.10）。公開サーバーでの挙動は v43.10 時点で未検証）
- 途中参加が「新しいラウンド中にスポーン」のままだと、新しいラウンドが来ない作り（1 ラウンドの中で待機 → プレイ → 結果をくり返す）では、途中参加の人がずっとスポーンしない。「即座にスポーン」にする。未検証（公開前の点検での判断。スポーンしない様子は確かめていない）。
- 自動スタートが 0（オフ）だと、公開サーバーでは待機フェーズが出るまで 90 秒待つ。未検証（点検の報告の記述。公開サーバーでは確かめていない）。
- あわせて見直す項目: 建築なし、資材の表示オフ、撃破フィードオフ、手動リスポーンなし、スポーンパッドを最大人数分。
- Island Settings は MCP の `ListClassicDeviceOptions` / `SetClassicDeviceOption` で読み書きできる（v43.10 は `DeviceToolset`、v44.00 は `CreativeDeviceTools.CreativeDeviceSubsystem`。ツールセットの移動は片側だけ確認（v44.00））。パスは `<レベル>:PersistentLevel.IslandSettings_0`（`IslandSettings0` では見つからない。v43.10 で確認）。値はエディタの表示言語のラベル。

### 5. v44.00 のプロジェクト設定と名前の規則（v44.00 のリリースノート。実機では見ていない）
- **Skeletal Mesh を mesh component にする設定**（Project Settings > Verse）: 新しく作るプロジェクトは既定で ON。既存のプロジェクトは任意で ON にでき、**一度 ON にすると戻せない**。ON にすると Skeletal Mesh の asset の Verse 名が `SK_X_asset` になり、`SK_X` を渡していたコードは 3509 になる。既存プロジェクトは、ON にしなければ影響しない。ON にする前に、Skeletal Mesh の名前を Verse で参照している箇所を grep して直す手順を作業項目にする。
- **entity / prefab の名前は Verse の識別子の規則に従う**（空白・先頭の数字は不可。`Door 01` や `1stDoor` はだめ）。新しく作るものから適用され、既存のものは後で移行される。新しく作るときは最初から `Door01` のような名前にする。

## アンチパターン
- 個別設定を何度も変えて、プリセットを確認しない。
- コードの既定値を見て「この値で動いている」と判断する。
- 既存プロジェクトで、参照箇所を直す前に Skeletal Mesh を mesh component にする設定を ON にする（戻せない）。

## v43 での変更
- 未検証（v43 以降で変わった可能性）: `SprintedEvent` の発火タイミングが修正された。ダッシュ判定に使っていれば確認する。
- 未検証（v43 以降で変わった可能性）: MCP と Python の設定がプロジェクト設定からエディタ設定へ移った。`toolsets.bEnableToolsetsForProject` 等をプロジェクトごとに有効にする手順は不要になった可能性がある。
- 未検証（v43 以降で変わった可能性）: アセットリダイレクタを Verse に反映する設定（`Reflect UE Redirectors into Verse Manifest`）が追加され、リフレクトされたアセットを持つモジュールがプロジェクト全体から見えるようになった（名前衝突に注意）。

## 関連
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
