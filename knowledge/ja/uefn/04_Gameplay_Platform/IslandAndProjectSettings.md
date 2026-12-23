# 島設定・プロジェクト設定・@editable の実値

> 要約: 設定を変えたのに反映されない、コードの既定値を直したのに挙動が変わらない、というときに疑う所をまとめました。上位プリセット、`@editable`の実値、v44.00のSkeletal Meshの設定（3509）とentity名の規則を扱います。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の項目はリリースノート。節ごとの内訳は「確認したこと」）

## 効かない設定が出る理由

島設定の移動プリセットが「Current BR」だと、個別の設定が保存されていても全部無視されます。スプリントやジャンプのスタミナ消費、クラスデザイナーの移動系の上書きも同じです。

もう一つよくあるのが`@editable`です。コードの既定値を変えても、レベル上で上書きされた値が優先されます。最大値を小さくする、回数を大きくする、といったデバッグ用の暫定値がレベルに残っていたこともあります。

それから、`@editable`の名前や型を変えると、エディタで設定した値は引き継がれません。

## 直し方

### 1. 設定が効かないときは「上位のプリセット / ロック」を最初に疑う

移動・スタミナ系は`locomotionPreset`をCustomにします。他の値をBR相当にそろえてから、個別の値を変えてください。

ちなみに、v44.00の時点ではVerseにスタミナを直接操作するAPIはありません。`SprintedEvent`を受けられるだけです。

デバイスが意図せず起動するときは、Trigger系の「踏むと反応」や`EnabledOnPhase`（Gameplay Onlyなど）を確認してください。チームを用途別に使う場合は、島設定のチーム数を先に増やしておきましょう（[TeamsAsIsolationZones](TeamsAsIsolationZones.md)）。

### 2. プロジェクト設定（.uefnproject / .uplugin）

Scene Graph、カスタムインベントリ、Python、Toolsetsを使う場合のexperimental設定は次のとおりです。

- `sceneGraph.bIsSceneGraphSystemAllowed`
- `sceneGraphExperimentalFeatures`
- `inventory.bIsCustomInventoryAllowed`
- `pythonExperimental.bEnablePythonForProject`
- `toolsets.bEnableToolsetsForProject`

`.uplugin`側は`EnableSceneGraph`と`EnableVerseAssetReflection`です。バージョン管理では、除外設定でIntermediate・Savedと生成物を外しておきます。

### 3. `@editable`の実値はレベルから読む

仕様確認やバグ調査では、コードの既定値を根拠にせず、MCPなどで読んだレベル上の値を使ってください。公開前チェックにも「本番値の確定」を入れておきます。

既定値を変えた場合は、配置済みインスタンスの値もそろえるか、実機で確認します。

名前や型を変える前には、アセットの中身から古い値を控えて、入れ直しを作業項目に残しましょう。単数から配列に変えて、複数の定義の値が消えた例があります。フィールドを削除すると、レベルに残った値は読み込み時に無視され、次の保存で消えます。

新しいフィールドはレベルに値が無いので、既定値が効きます。既定値を無効などの安全側にしておけば、レベル作業なしで入れられます。

裏返すと、**新しい`@editable`の既定値は既存のすべての配置に効きます**。例えば、NPCの攻撃に「ダメージまでの時間」を既定1.0秒で足すと、今まで0秒だった全NPCのダメージとヒット音が1秒遅れます。そのため、既定値は今までの挙動（0・無効）にします。要件で既定値が決まっている場合は、どの配置の挙動が変わるかを調べて報告に書いてください。

数値のコードの既定値を変えても、レベルに置いたcomponentには、エディタで保存された前の値が残っていました。数値を変えるときは、MCPでレベル側の値も読んで合わせます。コードの既定値もそろえてあげましょう。

値の読み書きに使うツールは次のとおりです。

| 対象 | ツール |
|---|---|
| Entity / Prefab（v43.10） | `EntityToolset.GetComponentProperty` / `SetComponentProperty` |
| Entity / Prefab（v44.00） | `EntityEditor.SceneGraphEditorSubsystem`に移りました。個々のツール名は[05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md)側です |
| Verseデバイスの`@editable` | `EditorToolset.ObjectToolset.SetProperties`（valuesはJSON文字列） |

### 4. 待機とプレイを1ラウンドの中でくり返す島のIsland Settings

公開サーバーでの挙動は、v43.10の時点では確認していません。1ラウンドの中で待機 → プレイ → 結果をくり返す作りの場合は、途中参加の設定に気をつけてください。「新しいラウンド中にスポーン」のままだと、新しいラウンドが来ないので、途中参加の人がずっとスポーンしません。「即座にスポーン」にします。公開前の点検での判断で、スポーンしない様子はまだ確認していません。

自動スタートが0（オフ）だと、公開サーバーでは待機フェーズが出るまで90秒待つ、という点検の報告もあります。こちらも公開サーバーでは未検証です。

あわせて見直す項目は、次のとおりです。

- 建築なし
- 資材の表示オフ
- 撃破フィードオフ
- 手動リスポーンなし
- スポーンパッドを最大人数分

Island Settingsは、MCPの`ListClassicDeviceOptions` / `SetClassicDeviceOption`で読み書きできます。v43.10は`DeviceToolset`、v44.00は`CreativeDeviceTools.CreativeDeviceSubsystem`です。

パスは`<レベル>:PersistentLevel.IslandSettings_0`で、`IslandSettings0`では見つかりません。値はエディタの表示言語のラベルで指定します。

### 5. v44.00のプロジェクト設定と名前の規則

ここはv44.00のリリースノートの内容で、実機では見ていません。

**Skeletal Meshをmesh componentにする設定**（Project Settings > Verse）があります。新しく作るプロジェクトは既定でONです。既存のプロジェクトは任意でONにできますが、**一度ONにすると戻せません**。

ONにすると、Skeletal MeshのassetのVerse名が`SK_X_asset`になります。`SK_X`を渡していたコードは3509になります。ONにしなければ既存プロジェクトには影響しません。ONにする前に、Verseで名前を参照している箇所をgrepして直す手順を、作業項目にしておきましょう。

**entityやprefabの名前は、Verseの識別子の規則に従います**。空白や先頭の数字は使えないので、`Door 01`や`1stDoor`はだめです。新しく作るモノから適用され、既存のモノは後で移行されます。最初から`Door01`のような名前にしておくと安心です。

## やってしまいがちなこと

個別の設定を何度も変える前に、プリセットを確認しましょう。コードの既定値を見て「この値で動いている」と判断するのも避けます。

既存プロジェクトでSkeletal Meshの設定をONにするのは、参照箇所を直してからにしてください。一度ONにすると戻せません。

## v43での変更

次の3つは、v43以降で変わった可能性がある内容です。まだ確認していません。

`SprintedEvent`の発火タイミングが修正されています。ダッシュの判定に使っていれば確認してください。

MCPとPythonの設定は、プロジェクト設定からエディタ設定へ移りました。`toolsets.bEnableToolsetsForProject`などをプロジェクトごとに有効にする手順は、不要になった可能性があります。

アセットリダイレクタをVerseに反映する設定（`Reflect UE Redirectors into Verse Manifest`）も追加されています。リフレクトされたアセットを持つモジュールがプロジェクト全体から見えるので、名前の衝突に注意してください。

## 確認したこと
- 片側だけ確認（v43.10）: 3の、新しい`@editable`の既定値が既存の配置に効くこと（保存ファイルの検索で、配置が値を持たないことを確認）と、レベルに前の値が残ること。
- 片側だけ確認（v43.10）: 4のIsland Settings。パスの書き方はv43.10で確認しました。公開サーバーでの挙動は未検証です。
- 片側だけ確認（v44.00）: ツールセットの移動。
- 未検証: 4の途中参加の人がスポーンしないこと、自動スタート0の90秒待ち。
- 未検証: v43での変更の3つ。
- v44.00のリリースノート（実機では見ていない）: 5。

## 関連
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
