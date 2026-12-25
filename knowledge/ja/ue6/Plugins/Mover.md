# Mover: ロールバック予測に対応したモジュール式の移動

> 要約: UE6のMoverを試したい人向けに、動くポーンの作り方と、「サーバーから移動を指示しても動かない」「状態が毎フレーム消える」などのハマりどころをまとめています。
> 対象: UE6 開発版（main、2026-11）

Moverは、アクターの移動をネットワーク予測とロールバックに対応した形で動かすプラグインです。Character Movement Component（CMC）の後継候補で、中心になるのは`UMoverComponent`です。移動モードなどを部品として差し替えられます。Experimentalでデフォルトでは無効なので、APIとデータ形式は予告なく変わる可能性があります。

CMCと大きく違うのは次の点です。

- `ACharacter`でなくても使えます。ルートはSceneComponentなら何でも大丈夫です（ただし標準の移動セットはカプセルとスケルタルメッシュが前提）。
- `Velocity`のような値を直接書き換えることはできません。
- 独自の入力や状態は、サブクラスを作らなくても、構造体を足すだけで扱えます。
- 全員が共通のタイムラインでシミュレートして、クライアントは少し先行して予測します。

バックエンドは用途で選びます。

| バックエンド | 用途 |
|---|---|
| Network Prediction（デフォルト） | 通常のネットワーク・スタンドアロン |
| Standalone | ネットワーク不要のとき。予測のコストを省く |
| Chaos Networked Physics（ChaosMover） | 物理駆動のキャラ |

## 動くポーンを作る

1. Mover（必要ならMoverExamples）を有効にします。NetworkPredictionなどの依存は自動で有効になります。
2. `APawn`派生にカプセルをルートとして置き、`UCharacterMoverComponent`を足します。Walking / Falling / Flyingの3モードが登録され、Fallingで始まります。
3. アクターの移動レプリケーションを切ります（`SetReplicatingMovement(false)`）。
4. ポーンに`IMoverInputProducerInterface`を実装します。
5. ネットワークゲームでは、Network PredictionのTicking PolicyをFixed、Simulated ProxyのLODをInterpolatedにします。

Blueprintだけで試したい場合は、MoverExamplesのサンプルマップと`AnimatedMannyPawn`がオススメです。

## 入力を渡す

```cpp
// 利用側の例
void ADemoPawn::ProduceInput_Implementation(int32 SimTimeMs, FMoverInputCmdContext& Cmd)
{
    FCharacterDefaultInputs& Inputs =
        Cmd.InputCollection.FindOrAddMutableDataByType<FCharacterDefaultInputs>();
    Inputs.SetMoveInput(EMoveInputType::DirectionalIntent, CachedMoveIntent);
    Inputs.bIsJumpPressed = bJumpHeld;
    Inputs.bIsJumpJustPressed = bJumpJustPressed;
    bJumpJustPressed = false; // 単発の入力だけ消費する
}
```

入力はイベントが来るたびに反映せず、いったんためておきます。そして、シミュレーション直前の`ProduceInput`でまとめて渡してあげます。上の例では、ジャンプを押した瞬間のフラグだけ、渡したあとにfalseへ戻しています。

`ProduceInput`は所有クライアントでしか呼ばれません。再シミュレーションのときも呼び直されないので、覚えておきましょう。

## 状態を変える

直接書き換えられない代わりに、モード、レイヤードムーブ、インスタント効果で変えます。

| やりたいこと | 方法 |
|---|---|
| テレポート / 速度を与える | `FTeleportEffect` / `FApplyVelocityEffect` |
| ダッシュ・打ち上げ | レイヤードムーブ（`FLayeredMove_LinearVelocity`、`ULaunchMoveLogic`） |
| ジャンプ | 入力の`bIsJumpJustPressed`。強さは`JumpUpwardsSpeed`（デフォルト500 cm/s） |
| モードを切り替える | `QueueNextMode`、入力の`SuggestedMovementMode`、Transition |
| 外部（カットシーンなど）で動かす | `SetOperationalMode`で外部制御にする |

独自の移動モードを作る場合は`UBaseMovementMode`を継承して、移動案を作る`GenerateMove`と、適用する`SimulationTick`を実装します。状態は`GetVelocity`、`IsOnGround`、`GetMovementModeName`、`OnLanded`、`GetPredictedTrajectory`などで取れます。

## サーバーから呼んでも動かないとき

PIEの専用サーバー構成では、**サーバー側のプレイヤーポーンに`RequestMoveByVelocity`を呼んでも動きません**。プレイヤーの移動要求は、クライアント側で呼んであげる必要があります。AIが操作するポーンなら、サーバー側で動きます。

ほかにも、次のような挙動があります。

- `ExternalControl`にしたあとの`SetActorLocation`はそのまま反映されて、モード名は`None`になります。
- `BackendClass`はレベル上のインスタンスでは変えられません。クラスかBlueprintのデフォルト値で設定してください。
- Pythonから`jump`、`queue_next_mode`、モードや移動の登録は呼べます。構造体を渡すレイヤードムーブや効果のキュー系は呼べません。
- 状態のタグは`Mover.IsOnGround` `Mover.IsInAir` `Mover.IsFalling`のようなドット区切りです。

## UE5系のコードを移すとき

非推奨になったものが多いので注意してください。モードの`OnGenerateMove` `OnSimulationTick`などは、`GenerateMove_Implementation` `SimulationTick_Implementation`に変わりました。旧名は`final`なので、オーバーライドするとコンパイルエラーになります。

キュー系のAPIは`FQueue*Params`構造体を受け取る形になりました（6.0）。レイヤードムーブやモディファイアの開始・終了は`OnActivated` / `OnDeactivated`です（5.9）。`GetFutureTrajectory`は`GetPredictedTrajectory`になっています。

また、ソース内にはScene Graphのエンティティを扱うための処理がありますが、Verseに公開されたMoverのAPIは見当たりません。

## ハマりやすい所

独自の状態データは、`PersistentSyncStateDataTypes`に登録しないと毎フレーム消えます。独自データは`ShouldReconcile`と`Interpolate`も正しく実装してください。シミュレーションの中では、ゲームスレッド側の変数を読まないようにします。

ほかにも引っかかる所がいくつかあります。

- 標準の移動セットにSwimmingは入りません。自分でモードを足して、名前を`Swimming`にします。
- `MaxWalkSlopeCosine`は角度ではなくcosの値です（デフォルト0.71）。
- レイヤードムーブの`DurationMs = 0`は「1回だけ」で、無期限は負の値です。`PreferredMode`は開始時だけ効きます。
- レベル上のインスタンスで`MovementModes`の要素を消したり差し替えたりすると、動かなくなることがあります。
- ChaosMoverはテレポート効果が効かず、遅延が増え、物理を使わないアクターと同期しません。

デバッグには、Gameplay DebuggerのMoverカテゴリ、ログの`LogMover`、Chaos Visual Debuggerが使えます。

## 関連
- [Cadence](Cadence.md)
- [Chooser_PoseSearch](Chooser_PoseSearch.md)
- [EnhancedInput](EnhancedInput.md)
