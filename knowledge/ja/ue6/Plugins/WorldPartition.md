# World Partition: 自動ストリーミング・Data Layer・HLOD の UE6 の既定値と注意点

> 要約: UE6のWorld Partitionで「Data Layerが切り替わらない」「配置したアクタがPIEで消える」と困る人向けに、UE6の既定値と注意点をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

World Partitionは、1つの大きなワールドをセル単位で自動的に読み込む仕組みです。アクタごとのファイル（OFPA）で保存して、エディタでは必要な範囲だけを読み込みます。プラグインではなく、エンジン本体の機能です。

| 要素 | 役割 |
|---|---|
| Runtime Hash | 実行時のセル分割。UE6の新規マップ既定は`WorldPartitionRuntimeHashSet` |
| Streaming Source | どこを読み込むかの基準（プレイヤーや任意のコンポーネント） |
| Data Layer | アクタのグループをUnloaded / Loaded / Activatedで切り替える |
| HLOD | 遠景の代理メッシュ |
| Level Instance | 別レベルを部品として置く |

新規マップでWorld Partitionを使うかどうかは、既定がfalseです（プロジェクト設定で変えられる）。ちなみに、Scene Graphのエンティティは**別のストリーミング**を使うので、Data LayerやHLODの影響を受けません。

## グリッドを決める

World SettingsのRuntime Hashで、パーティションの`CellSize`と`LoadingRange`を決めます。新規マップの既定はCellSize 12800、LoadingRange 25600の2Dです。Open Worldテンプレートは25200 / 76800で、作り方によってグリッドが違います。

小物用の細かいパーティションを足して、アクタの`RuntimeGrid`で振り分けることもできます。PIEで`wp.Runtime.ToggleDrawRuntimeHash2D`を打つと、セルと読み込み範囲が見えます。生成エラーはMessage Logの「Streaming Generation」に出ます。

## イベントでエリアを出し入れする

1. Data Layerアセットを作り、Typeが**Runtime**であることを確かめます。
2. ワールドにインスタンスを足して、アクタを割り当てます。初期状態はUnloadedです。
3. サーバー側でData Layer Managerの`SetDataLayerRuntimeState`を呼びます（`Activated`。読み込むだけなら`Loaded`）。
4. 表示の完了は`IsStreamingCompleted`で待ちます。

「切り替えようとしても効かない」という場合は、アセットの型を見てみましょう。**型がEditorだと、実行時に切り替えられません。** Content Browserで作るとRuntimeになりますが、コードやMCPで直接作るとEditorになる可能性があります。

また、割り当てたアクタがPIEで消えるのは、初期状態がUnloadedだからです。

## 行き先を先読みする

行き先のアクタに`WorldPartitionStreamingSourceComponent`を付けて、切り替えの前に有効化します。`IsStreamingCompleted`がtrueになってから移動して、終わったら無効化してあげます。

## HLODと一括処理

HLOD Layerを作ってWorld Settingsの既定に設定し、BuildメニューかPythonの`build_hlods`で作ります。グリッドの設定はHLOD Layerではなく、パーティション側で行います。

MCPのLevelToolset（Experimental、エディタ専用）では、World Partitionのマップ作成（`bWorldPartition=true`）、未ロードを含むアクタ検索、Data Layerの取得ができます。ロード・アンロードやLevel Instanceの操作もできます。

## 専用サーバーと参照の注意

**専用サーバーは、既定ではストリーミングしません**（`wp.Runtime.EnableServerStreaming` = 0の状態で、全部を読み込む）。有効にすると、プレイヤーから遠いサーバー側のAIや物理が消えるので気を付けてください。

互いに参照するアクタは同じセルにまとめられます。何でも参照する管理用アクタがあると、巨大なセルができやすいです（推測）。

`Is Spatially Loaded`を切ったアクタは常に読み込まれるので、多用するとメモリが増えます。逆に、ルール用のアクタを空間ロードにすると、遠くに行ったときに消えてしまいます。

空間ロードのアクタを、常時ロードのアクタやWorld Settings・Level Blueprintから直接参照すると生成エラーになります。Soft参照にして、ロードを待ちましょう。

## そのほかの落とし穴

- `bBlockOnSlowStreaming`は、読み込みが遅れるとゲームスレッドを待たせます。
- Level Instanceの既定（Embedded）は中身がメインのセルに分配されるので、まとめての表示切り替えはできません。まとめて扱う場合はStandaloneにします。
- 未ロードのアクタは、検索や一括編集の対象になりません。
- OFPAのファイル名はハッシュなので、コミットの漏れ（削除ファイル）に注意してください。

## UE5からの変化

既定のRuntime Hashは、SpatialHash系からRuntimeHashSetになりました。ラベルベースの古いData Layerは非推奨で、Data Layerはアセットが必須です（5.8）。HLODのグリッド設定はパーティション側に移り（5.7）、`UDataLayerSubsystem`は`UDataLayerManager`に変わっています。

## 確認したこと
- エディタで確認: 作り方でグリッドが違うこと、MCPでのマップ作成・アクタ検索・Data Layerの取得、作り方でData Layerアセットの型がEditorになる可能性があること。
- ソースで確認: MCPでのロード・アンロードとLevel Instanceの操作、上に挙げていない内容。

## 関連
- [Landscape](Landscape.md)
- [Water](Water.md)
- [SmartObjects](SmartObjects.md)
- [Iris](Iris.md)
