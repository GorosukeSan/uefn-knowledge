# AnimNext / UAF: AnimBlueprint の次のアニメーション基盤（UE6）

> 要約: UAFを有効にしたのにキャラクターが動かない、という場合に確かめたい`bEnableAnimation`の設定と、UAFの始め方を紹介します。
> 対象: UE6 開発版（main、2026-11）

## 何をするものか

RigVMのグラフでアニメーションを組み、ワーカースレッドで実行する仕組みです。AnimBlueprintの置き換え候補ですが、AnimBlueprintが廃止されたわけではありません。

以前はAnimNextという名前でしたが、Unreal Animation Framework（UAF）に改名されました。クラス名は`UUAF*`に変わっています。ただ、ファイル名やCVar（`a.AnimNext.*`）には旧名が残っています。

関連するプラグインはすべてExperimentalで、デフォルトは無効です。ただしEntityFrameworkを有効にすると、依存としてUAF系も一緒に有効になります。

ランタイムは2つあります。以前からあるTrait（Trait Stack）は、今後非推奨になる方向で、新しいノードはAnimNode / AnimOp側に作ります。モーションマッチングのように、両方にノードがある機能もあります。

| 主なアセット・クラス | 役割 |
|---|---|
| `UUAFSystem`（旧AnimNextModule） | 実行の起点。イベント（Initialize / PrePhysics / PostPhysics）を持つ |
| `UUAFAnimGraph` | Trait系のアニメグラフ |
| `UUAFAnimTree` | AnimNode系のツリー |
| `UUAFSharedVariables` | 共有変数 |
| `UUAFComponent` | アクターに付け、Systemを実行する |

プラグインにはAnim GraphとAnim Nodeがあります。ほかに、Chooser、Pose Search、State Tree、Control Rig、Layering、Warping、Massなどとの連携があります。

## 使い方

### テンプレートからキャラクターを動かす

1. `UAF`と`UAF Anim Graph`を有効にします（新しいAnimNode側のノードを使うなら`UAF Anim Node`も）。
2. ウィザードで基本テンプレートを作ります（`/UAFAnimGraph/Templates/BasicCharacter/`）。
3. アクターに`UAF Component`を足し、`AssetData`でSystemを指定します。`OutputComponent`が空なら、最初のSkeletal Meshに書きます。
4. **そのSkeletal Meshの`bEnableAnimation`をfalseにします**。
5. アニメを足します。テンプレートのグラフは出力ノードだけなので、そのままではリファレンスポーズになります。Trait StackにSequencePlayerを載せて出力につなぐと、PIEでボーンが動きました。
6. ゲーム側からは、`SetVariable`（入力変数）で速度などを渡します。

いきなり全部を置き換える必要はありません。既存のAnimBlueprintに`AnimNext Graph`ノードを置いて、一部だけUAFにする移行のためのノードもあります。CVar `a.AnimNextForceAnimBP`を0以外にすると、そのノードは入力ポーズをそのまま出力するので、比較に使えます。

### Pythonから触る

グラフは、`<アセット>:EditorData.RigVMGraph_Controller`のコントローラーで編集できます。`add_trait_by_name`や`add_link`などが使えます。内部向けのAPIなので、バージョンが変わると壊れる可能性があります。

一方、コンポーネントの`SetVariable`系は、Pythonから呼べません。

### Scene GraphのVerseから再生する

```verse
# MyWalk はアセットから作られる skeletal_animation のクラス。名前は例
if (Result := Entity.PlaySkeletalAnimation[MyWalk{IsLooping := true}]):
    Print("playing")
```

Verseから使えるのは、`skeletal_animation`と`PlaySkeletalAnimation`、`easing_window`と`EaseOut`です（いずれも`@experimental`）。メッシュとアニメを、アセットリフレクションとScene Graphアニメーションを有効にしたプラグインに置くと、それぞれVerseのクラスになります。この`PlaySkeletalAnimation`の内部もUAFです。

もし同じ形で呼んだのにTポーズのままの場合は、PIEの設定を確かめてください。StandaloneのPIEではTポーズのままでしたが、専用サーバー＋クライアントのPIEにしてIrisを使うと再生されました。Irisを使うには、プラグインの有効化と`net.Iris.UseIrisReplication=1`の両方が必要です。

なお、UAFのグラフ自体をVerseで書く手段はありません。

## 仕組み

`UUAFComponent`がSystemを登録し、Systemのイベントからグラフ（またはAnimTree）をワーカースレッドで評価します。結果はSkeletal Meshのポーズに書き込まれます。

ゲーム側との受け渡しは変数で行います。出力変数は「最後に終わった評価」の値になるので、その点に気を付けてください。

所有者が`ACharacter`でMeshに出力する場合は、`bSetupCharacterMovementDependency`（デフォルトtrue）により、CharacterMovementの後に評価します。

## 落とし穴

`bEnableAnimation`がtrueのままだと、UAFは何も書かず、毎フレーム警告が出ます。実行中に切り替えるとリファレンスポーズが合わないという警告が出るので、最初からfalseにしておきましょう。

`InitMethod`のデフォルト`InitializeAndPauseInEditor`は、エディタでは1回評価して止まります。PIEでは動くので、壊れているわけではありません。

SequencePlayerの`LoopMode`は、デフォルトの`Auto`だとアニメ側の`bLoop`に従います。繰り返したい場合は`ForceLoop`にしてあげます。

ワーカースレッドで動くので、ゲームスレッドのオブジェクトは直接読まず、変数にコピーして渡します。名前で指定する`SetVariable`は非推奨なので、変数の参照を受け取る関数を使いましょう。

ChooserのSignatureアセットは、UAFでは使えません。また、Experimentalで、作り直しの途中の部分も多いので、APIは変わる可能性があります。UAF専用のMCPツールはありません。

## 関連

- [Mover](Mover.md)
- [Chooser_PoseSearch](Chooser_PoseSearch.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [StateTree](StateTree.md)
