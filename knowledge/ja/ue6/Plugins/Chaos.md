# Chaos: 物理の設定・非同期物理・破壊・ネットワーク予測（UE6）

> 要約: 非同期物理を切り替えても効かない、壊れた破片の位置が取れない、といった場合の原因と、UE6のChaosのデフォルト値を紹介します。
> 対象: UE6 開発版（main、2026-11）

## 何をするものか

剛体、破壊（Geometry Collection）、布、筋肉などの変形体（Flesh）、車両、ネットワーク物理をまとめて扱う物理エンジンです。剛体の中核はエンジン本体にあって、ほかは多くがプラグインになっています。

| 機能 | プラグイン | 状態・デフォルト |
|---|---|---|
| 破壊ツール | ChaosEditor（Geometry Collectionも依存で有効になる） | Beta、デフォルトで有効 |
| 布（従来型） | Chaos Cloth | デフォルトで有効 |
| 布（Cloth Asset / Outfit） | ChaosClothAsset / ChaosOutfitAsset | デフォルトで無効（OutfitはBeta） |
| 車両 | ChaosVehiclesPlugin / ChaosModularVehicle | Experimental、無効 |
| 筋肉などの変形体 | ChaosFlesh | Experimental、無効 |
| 目標のポーズに物理の力で追従させる | PhysicsControl | 正式版 |
| 記録・再生 | ChaosCaching | Experimental、無効 |
| 物理デバッグ | Chaos Visual Debugger | Beta、有効 |

## 使い方

### 主なデフォルト値

| 設定 | デフォルト |
|---|---|
| 重力 | -980 |
| 非同期物理（`bTickPhysicsAsync`） | 無効（固定dtは1/30秒） |
| サブステップ（`bSubstepping`） | 無効（有効時は1/60秒 × 最大6） |
| 最大物理dt | 1/30秒 |
| ソルバーの反復回数 | Position 8、Velocity 2、Projection 1 |
| 物理予測（`bEnablePhysicsPrediction`） | 無効 |
| `np2.TickOffsetBufferTime` | 90 ms（説明文には60とある） |

### 非同期物理を使う

1. プロジェクト設定 > Physics > Framerateで`Tick Physics Async`をONにします。ワールドを作り直すと反映されます。
2. アクターかコンポーネントの`bAsyncPhysicsTickEnabled`をtrueにします。
3. `AsyncPhysicsTickActor` / `AsyncPhysicsTickComponent`（BlueprintではAsync Physics Tick）で、力やトルクを加えます。
4. 表示は補間されます（`p.UseAsyncInterpolation`）。遅れは固定dt × `p.AsyncInterpolationMultiplier`（デフォルト2）です。

### 剛体をネットワークで予測する

1. `bEnablePhysicsPrediction`と`bTickPhysicsAsync`を両方ONにします。
2. 対象アクターの`PhysicsReplicationMode`を`Resimulation`にします。ぶつかり合う物体も同じモードにします。
3. 入力で動かすポーンには`UNetworkPhysicsComponent`を付けて、C++で入力と状態の構造体を定義します。

モードは`Default` / `PredictiveInterpolation` / `Resimulation`（表示名にWIP）/ `None`の4つです。Moverを使う場合は、[Mover](Mover.md)のChaos側の実装がこの仕組みを使います。

### 破壊を使う

FractureモードかDataflowでStatic Meshを割って、`UGeometryCollectionComponent`で扱います。実行中は`ApplyExternalStrain`、`CrumbleCluster`、`SetAnchoredByBox`などで、壊したり固定したりできます。

```python
import unreal

def on_break(event):
    unreal.log("broke")

# gc は PIE 中の GeometryCollectionComponent
gc.set_notify_breaks(True)
gc.on_chaos_break_event.add_callable(on_break)
```

割れたことを受け取りたい場合は、`bNotifyBreaks`（デフォルトfalse）をtrueにします。そのうえで、割れたときに呼ぶ関数を登録してあげます。

参考までに、1 mの立方体を41片に割ったもの（密度2500）を床に落とすと、次のようになりました。しきい値はデフォルトのままで、約10 m/sの着地では6片、約24 m/sではすべて割れています。

### Physics AssetをMCPで編集する

ExperimentalのPhysicsToolsetsを有効にすると、`PhysicsAssetToolset`が使えます。`CreateFromMesh`は、同じフォルダに`<メッシュ名>_PhysicsAsset`を作ります。単位はcmと度です。

気をつけたいのはカプセルです。`Length`は円柱部分だけなので、全高は`Length + 2 × Radius`になります。`SetCapsule`に別の名前を渡すと、置き換えずに追加されます。保存は自分で呼んでください。

### 記録して調べる

コンソールで`p.Chaos.StartVDRecording`を実行し、操作してから`p.Chaos.StopVDRecording`で止めます。記録はChaos Visual Debuggerで開きます。

## 仕組み

ゲームスレッドと物理スレッドはそれぞれ別にデータを持っていて、値は毎ステップ受け渡します。C++で物理スレッド側の処理を足すときは、`TSimCallbackObject`を使います。

ステップ方式は`VariableSync`、`FixedSync`、`FixedAsync`の3つに整理されました。`SetAsyncDeltaTime`は6.0で非推奨なので、`SetStepMode` / `SetFixedDeltaTime`を使いましょう。

新しい剛体API（`UE::Physics`、RigidPhysicsモジュール）はExperimentalです。通常のビルドでは無効になっていて、使えません。

## 落とし穴

`bTickPhysicsAsync`はワールド作成時に決まるので、実行中に切り替えても効きません。

設定画面の`bSubsteppingAsync`は、参照しているコードが見当たりません（2026-11のmain）。`p.Chaos.Solver.Iterations.*`はデフォルトが-1（プロジェクト設定を使う）で、値を入れると全ソルバーを上書きします。

`GeometryCollectionActor`は、破片が落ちてもアクターの位置が変わりません。壊れたあとの位置を知りたい場合は、ルートのtransformを`GetRootCurrentTransform`で読みます。

PIEを始めた直後は、物理の開始が少し遅れます。

布の古いエディタプラグインはDeprecated表示です。新しく始めるなら、ChaosClothAssetEditorCore側を使うのがオススメです。

また、Scene Graphの当たり判定クエリはありますが、剛体・力・質量を操作する公開Verse APIはありません（2026-11のmain時点）。

## 関連

- [Mover](Mover.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [Iris](Iris.md)
- [Niagara](Niagara.md)
