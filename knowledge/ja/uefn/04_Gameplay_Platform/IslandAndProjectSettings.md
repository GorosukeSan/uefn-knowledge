# 島設定・プロジェクト設定・@editable の実際の値

> 要約: 設定を変えたのに反映されない、コードのデフォルト値を直したのに挙動が変わらない、というときに疑う所をまとめました。上位プリセット、`@editable`の実際の値、v44.00のSkeletal Meshの設定（3509）とentity名の規則を扱います。
> 対象: UEFN v44.00

## 効かない設定が出る理由

島設定の移動プリセットが「Current BR」だと、個別の設定が保存されていても全部無視されます。スプリントやジャンプのスタミナ消費、クラスデザイナーで上書きした移動の設定も同じです。

もう一つよくあるのが`@editable`です。コードのデフォルト値を変えても、レベル上で上書きされた値が優先されます。

それから、`@editable`の名前や型を変えると、エディタで設定した値は引き継がれません。

## 直し方

### 1. 設定が効かないときは「上位のプリセット / ロック」を最初に疑う

移動やスタミナの設定は、`locomotionPreset`をCustomにします。他の値をBR相当にそろえてから、個別の値を変えてください。

ちなみに、v44.00の時点ではVerseにスタミナを直接操作するAPIはありません。`SprintedEvent`を受けられるだけです。

デバイスが意図せず起動するときは、トリガーなどの「踏むと反応」や`EnabledOnPhase`（Gameplay Onlyなど）を確認してください。チームを用途別に使う場合は、島設定のチーム数を先に増やしておきましょう（[チームで、場所ごとに対象のプレイヤーを分ける](TeamsAsIsolationZones.md)）。

### 2. プロジェクト設定（.uefnproject / .uplugin）

Scene Graph、カスタムインベントリ、Python、Toolsetsを使う場合のexperimental設定は次のとおりです。

- `sceneGraph.bIsSceneGraphSystemAllowed`
- `sceneGraphExperimentalFeatures`
- `inventory.bIsCustomInventoryAllowed`
- `pythonExperimental.bEnablePythonForProject`
- `toolsets.bEnableToolsetsForProject`

`.uplugin`側は`EnableSceneGraph`と`EnableVerseAssetReflection`です。バージョン管理では、除外設定でIntermediate・Savedと生成物を外しておきます。

### 3. `@editable`の実際の値はレベルから読む

仕様確認やバグ調査では、コードのデフォルト値を根拠にせず、MCPなどで読んだレベル上の値を使ってください。公開前チェックにも「本番値の確定」を入れておきます。

デフォルト値を変えた場合は、配置済みインスタンスの値もそろえるか、実機で確認します。

名前や型を変える前には、アセットの中身から古い値を控えて、入れ直しを作業項目に残しましょう。フィールドを削除すると、レベルに残った値は読み込み時に無視され、次の保存で消えます。

新しいフィールドはレベルに値が無いので、デフォルト値が効きます。デフォルト値を、無効など今の動きに影響しない値にしておけば、レベル作業なしで入れられます。

逆にいうと、**新しい`@editable`のデフォルト値は既存のすべての配置に効きます**。そのため、デフォルト値は今までの挙動（0・無効）にします。要件でデフォルト値が決まっている場合は、どの配置の挙動が変わるかを調べて報告に書いてください。

数値のコードのデフォルト値を変えても、レベルに置いたcomponentには、エディタで保存された前の値が残っていました。数値を変えるときは、MCPでレベル側の値も読んで合わせます。コードのデフォルト値もそろえてあげましょう。

値の読み書きに使うツールは次のとおりです。

| 対象 | ツール |
|---|---|
| Entity / Prefab（v43.10） | `EntityToolset.GetComponentProperty` / `SetComponentProperty` |
| Entity / Prefab（v44.00） | `EntityEditor.SceneGraphEditorSubsystem`に移りました。個々のツール名は[05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md)にあります |
| Verseデバイスの`@editable` | `EditorToolset.ObjectToolset.SetProperties`（valuesはJSON文字列） |

### 4. 待機とプレイを1ラウンドの中でくり返す島のIsland Settings

1ラウンドの中で待機 → プレイ → 結果をくり返す作りの場合は、途中参加の設定に気をつけてください。デフォルトの「新しいラウンド中にスポーン」は、新しいラウンドで途中参加の人をスポーンさせる設定です。この作りには新しいラウンドが来ないので、「即座にスポーン」にします。

自動スタートが0（オフ）だと、公開サーバーでは90秒のカウントダウンのあとに始まります（エディタの項目の説明）。

あわせて見直す項目は、次のとおりです。

- 建築なし
- 資材の表示オフ
- 撃破フィードオフ
- 手動リスポーンなし
- スポーンパッドを最大人数分

Island Settingsは、MCPの`ListClassicDeviceOptions` / `SetClassicDeviceOption`で読み書きできます。v43.10は`DeviceToolset`、v44.00は`CreativeDeviceTools.CreativeDeviceSubsystem`です。

パスは`<レベル>:PersistentLevel.IslandSettings_0`で、`IslandSettings0`では見つかりません。値はエディタの表示言語のラベルで指定します。

### 5. v44.00のプロジェクト設定と名前の規則

ここはv44.00のリリースノートの内容です。

**Skeletal Meshをmesh componentにする設定**（Project Settings > Verse）があります。新しく作るプロジェクトはデフォルトでONです。既存のプロジェクトは任意でONにできますが、**一度ONにすると戻せません**。

ONにすると、Skeletal MeshのassetのVerse名が`SK_X_asset`になります。`SK_X`を渡していたコードは3509になります。ONにしなければ既存プロジェクトには影響しません。ONにする前に、Verseで名前を参照している箇所をgrepして直す手順を、作業項目にしておきましょう。

**entityやprefabの名前は、Verseの識別子の規則に従います**。空白や先頭の数字は使えないので、`Door 01`や`1stDoor`はだめです。新しく作るモノから適用され、既存のモノは後で移行されます。最初から`Door01`のような名前にしておくと安心です。

## やってしまいがちなこと

個別の設定を何度も変える前に、プリセットを確認しましょう。コードのデフォルト値を見て「この値で動いている」と判断するのも避けます。

既存プロジェクトでSkeletal Meshの設定をONにするのは、参照箇所を直してからにしてください。一度ONにすると戻せません。

## v43での変更

v43では、次の3つが変わりました。

`SprintedEvent`が呼ばれるタイミングが修正されています。ダッシュの判定に使っていれば見直してください。

MCPとPythonの設定は、プロジェクト設定からエディタ設定へ移りました。

アセットリダイレクタをVerseに反映する設定（`Reflect UE Redirectors into Verse Manifest`）も追加されています。Verseに反映されたアセットを持つモジュールがプロジェクト全体から見えるので、名前の衝突に注意してください。

## 関連
- [チームで、場所ごとに対象のプレイヤーを分ける](TeamsAsIsolationZones.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
- [クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)
