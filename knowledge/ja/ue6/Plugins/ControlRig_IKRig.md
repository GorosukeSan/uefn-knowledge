# Control Rig / IK Rig / IK Retargeter: スクリプトから作る・直す（UE6）

> 要約: Pythonで作ったControl Rigが動かない、Retargeterに何も入っていない、という場合の原因と、スクリプトでの作り方を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

**Control Rig**は、RigVMのノードグラフで動くリグです。Modular Rigは部品（モジュール）を接続して、1つのリグにします。

**IK Rig**は、スケルトンにゴールとソルバー（Full Body IK、Limb IK、Pole Solver、Body Mover、Set Transform、Stretch Limb）を持たせるアセットです。

**IK Retargeter**はアニメを別のスケルトンへ移すもので、処理はOp（操作）の積み重ねになっています。

Control Rig、IK Rig、RigVMは正式版で、既定で有効です。Control Rig Modules、Spline、PhysicsはBetaで、こちらも既定で有効です。

## 使い方

### Control Rigアセットを作る

```python
import unreal

runtime = unreal.ControlRigAssetFactory.create_new_control_rig_asset("/Game/Rig/CR_Sample")
editor_asset = runtime.get_editor_asset()          # 編集はこちらで行う
controller = editor_asset.get_controller()

# 作ったばかりのグラフは空なので、Forwards Solve のノードを自分で足す
controller.add_unit_node_from_struct_path(
    "/Script/ControlRig.RigUnit_BeginExecution", "Execute",
    unreal.Vector2D(0.0, 0.0), "BeginExecution")
editor_asset.recompile_vm()
```

UE6の新しいControl Rigは、Blueprintではないアセット（`ControlRigRuntimeAsset`）が既定です。作ったばかりのグラフは空なので、Forwards Solveのノードは自分で足してあげます。このコードは、このままの形では確認していません（呼び出し自体はエディタで確認しています）。

階層の編集は、`get_hierarchy_controller()`の`add_bone`、`add_null`、`add_control`、`import_bones_from_asset`などで行います。多くの関数は、Pythonの同等コマンドを出力する引数を持っています。

旧来の`ControlRigBlueprint`も、`ControlRigBlueprintFactory`を指定すれば作れます。型が違うので、スクリプトではどちらを使っているか意識してください。

### Control Rigのイベント

| イベント | 用途 |
|---|---|
| Construction / PostConstruction | 階層を作る |
| Forwards Solve（前後にPre / Post） | 通常の計算（コントロールから骨） |
| Backwards Solve | 逆計算（骨からコントロール）。焼き込みやレイヤードCRに必要 |
| Interaction | ビューポート操作中だけ |

### IK RigとRetargeter

1. `IKRigDefinitionFactory`でIK Rigを作り、`IKRigController`で`set_skeletal_mesh`、`apply_auto_generated_retarget_definition`、`apply_auto_fbik`を呼びます。人型なら、これだけでチェーンとゴールが入りました。
2. `IKRetargetFactory`でRetargeterを作り、`IKRetargeterController`の`set_ik_rig`でソースとターゲットを指定します。
3. `add_default_ops()`を呼びます。Pelvis Motion、FK Chains、Run IK Rig、Root Motion、Remap Curvesが順に入ります。
4. `validate_retargeter()`で確かめます。
5. 一括変換は`IKRetargetBatchOperation.run_batch_retarget`です。`assets_to_retarget`は`AssetData`の配列で渡してください（アセット本体だと型エラー）。

`set_ik_rig`しただけではOpが0個のままです。`add_default_ops()`を忘れないようにしましょう。

アセットを変えずに姿勢だけ計算したい場合は、`IKRetargetEvaluationSubsystem`（Experimental、Pythonから呼べる）を使います。

### 実行時に使う

AnimBlueprintのControl Rig / IK Rig / Retarget Pose From Meshノードがあります。アクター側には、`ControlRigComponent`と`IKRigComponent`があります。UAFグラフ用のノードは、[AnimNext](AnimNext.md)側のプラグインにあります。

Sequencerの操作は`ControlRigSequencerLibrary`にまとまっていて、多くの関数がAIツール向けにも公開されています。レイヤードのControl Rigトラックは、Backwards Solveを持つリグだけで使えます。

## 仕組み

編集用（`ControlRigEditorAsset`）と実行用（`ControlRigRuntimeAsset`）が分かれました。CVar `RigVM.BlueprintIndependentAssets`（既定true）が新方式を選びます。旧BPから移す関数もあります。

Retargeterのチェーン対応は、Opごとに持ちます。IKゴールを加工するOp（Blend to Source、Speed Plant、Stride Warp、Floor Constraintなど）は、Run IK Rigの子にしてください。

5.9でControl Rigの階層内部が作り直され、要素ポインタを取るC++の関数は非推奨になりました。要素キーを取る関数は残っています。

物理はControl Rig本体から外れて、Control Rig Physics（Beta）が持つようになりました。

## 落とし穴

Pythonで作ったリグには、イベントノードがありません。動かないと思ったら、まずノードを足したかを確かめてください。

IK Retargeterの旧設定APIは、Op方式に置き換わりました。旧API（`GetChainSettings`など）は5.6で非推奨なので、`get_op_controller`経由に書き換えましょう。旧Op「Retarget IK Goals」はDeprecatedで、古いアセットは読み込み時に分割されます。

AIツール用のAnimationAssistantToolset（Experimental）には、IK Rig / Retargeter専用のツールがありません。PythonでControllerを直接呼びます。

また、メッシュの`skeleton`はPythonから差し替えられません。Control Rig / IK RigのVerse APIは、公開されていません（2026-11のmain時点）。

## 確認したこと
- エディタで確認（Python）: `ControlRigBlueprint`も作れること、Control Rigの作成で使う呼び出し（ページ内のコードそのままは未検証）。
- エディタで確認: 人型でIK Rigのチェーンとゴールが入ること、`add_default_ops()`で入るOp、`assets_to_retarget`の型。
- エディタで確認: 作ったリグにイベントノードが無いこと、`set_ik_rig`だけではOpが入らないこと、`skeleton`を差し替えられないこと。

## 関連

- [AnimNext](AnimNext.md)
- [Mover](Mover.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
- [MetaHuman](MetaHuman.md)
