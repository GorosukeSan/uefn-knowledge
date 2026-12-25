# Niagara: UE6 での再生制御・Verse からの操作・AI ツール

> 要約: UE6のNiagaraで「やり直したのに前の粒子が残る」「サーバーで起動しない」と困る人向けに、再生と停止の呼び分けを、C++とVerseの両方でまとめています。
> 対象: UE6 開発版（main、2026-11）

NiagaraはUE6でもデフォルトで有効です。System（アセット）の中にエミッターを並べて、モジュールで粒子を作ります。エミッターはCPUかGPUで動きますが、SystemとEmitterのスクリプトは常にCPUです。GPUに移るのはParticleスクリプトだけです。

## コードから出して止める

```cpp
// 利用側の例: 付けっぱなしのオーラはプールを手動で返す
UNiagaraComponent* Aura = UNiagaraFunctionLibrary::SpawnSystemAttached(
    AuraSystem, Mesh, TEXT("spine_03"), FVector::ZeroVector, FRotator::ZeroRotator,
    EAttachLocation::SnapToTarget, false, true, ENCPoolMethod::ManualRelease);
Aura->SetVariableLinearColor(TEXT("Color"), FLinearColor::Red);
// 終了時
Aura->Deactivate();
Aura->ReleaseToPool();
```

付けっぱなしのオーラを出して、色を変え、終わったらプールに返す例です。撃つたびに出すような使い捨てのエフェクトは`AutoRelease`で大丈夫です。ただし`AutoRelease`の場合、生成したティックより後で触るのは安全ではありません。後から値を変えたい場合は、この例のように`ManualRelease`にしてください。

| やりたいこと | 関数 |
|---|---|
| 出す | `SpawnSystemAtLocation` / `SpawnSystemAttached` |
| 値を渡す | `SetVariableFloat` / `SetVariableLinearColor`など |
| 止める（残りは寿命まで） | `Deactivate()` |
| すぐ消す | `DeactivateImmediate()` |
| 最初から（粒子は残る） | `ResetSystem()` / `Activate(true)` |
| 粒子も消して作り直す | `ReinitializeSystem()` |

## やり直しても粒子が残る

`Activate()`は、動作中に呼んでも何もしません。最初からやり直すなら`ResetSystem()`か`Activate(true)`ですが、この2つは今ある粒子を消してくれません。前の粒子も消して出し直したい場合は、`ReinitializeSystem()`を使います。

また、**専用サーバーではNiagaraは起動しません。** サーバー側の判定に、Niagaraの状態を使わないようにしましょう。

## Verseのparticle_system_component

アセットごとに生成されるコンポーネント（`particle_system_component`の派生）を、エンティティに付けて使います。位置は`transform_component`で決まります。

| 操作 | 動き |
|---|---|
| `Play()` | 有効なら**毎回最初からやり直す**（今ある粒子は消えない） |
| `Stop()` | 新しい生成を止める。粒子は寿命まで残る |
| `Disable()` | すぐ消える |
| `Enable()` | `AutoPlay`がtrueなら再生する |

すぐに消したいときは`Stop()`ではなく`Disable()`です。ただし、アクター側から来たコンポーネント（ブリッジ）の場合は、`Stop()`でもすぐ消えます。

Userパラメータは、派生クラスのフィールドに値を入れて設定します。Verseのintはint32に切り詰められ、floatは単精度になるので、大きな値は精度が落ちます。

## エミッターまわりの用語

- **Stateless（Lightweight）エミッター**: 固定のモジュールだけを使う軽量版で、バウンズも固定のみです。大量に置く単純な環境エフェクト向けです。
- **Effect Type**: 複数のSystemで共有するカリング方針です（距離、同時数、見えないときの扱い、品質レベル別）。
- **Userパラメータ**: 外から設定する値です。コードからは`User.`を省いた名前でも指定できます。

EventsはCPUが必要で、GPU専用のData InterfaceとSimulation StageはGPUが必要です。

## AIツール（MCP）

`NiagaraToolsets`（Experimental、エディタ専用、デフォルトで無効）で、Systemの作成、構成の読み取り、モジュールの追加、入力の設定、スタックの警告確認ができます。

1. テンプレートから作ります。
2. `GetEmitterTopology`で名前を確かめます。
3. `SetStackInputData`で変えます。
4. `GetStackIssues`で確認します。

コンパイル中に確認用のツールを呼ぶと、完了まで待ちます。待ち時間はCVarの`NiagaraToolset.CompileWaitTimeoutSeconds`で、デフォルトは120秒です。

## 数を確かめる

PIEのワールドで`fx.Niagara.DumpComponents`を実行すると、エミッターごとの粒子数がログに出ます。GPUエミッターは数が出ますが、**Statelessは行が出ないので数えられません**。`fx.Niagara.Debug.Hud`を引数なしで実行すると、指定できるキーが一覧で出ます。

アセットのコンパイル中やPSOが未準備のときは、整ってから起動します。最初の1回が遅れることがあります。

## そのほかの落とし穴

GPUエミッターではDynamic Boundsが使えず、スタックに警告が出ます。FixedかProgrammableにしてください。

- `bFixedTickDelta`はゲームスレッドで同期実行になり、多用すると重くなります。`bAlwaysRender`はカリングを止めます。
- Sequencerで正確に再現したい場合は、`bDeterminism`と固定の乱数シードがオススメです。
- UIに描くNiagaraUIRendererは、CPU粒子だけです。
- Motion DesignのClonerは、実用上`r.GenerateMeshDistanceFields=True`が必要です。

## 関連
- [Water](Water.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
- [Chaos](Chaos.md)
