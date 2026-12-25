# Cadence: 固定ステップのネットワーク物理と予測（UE6）

> 要約: Cadenceを有効にしたのに何も起きない、という場合の原因（`cadence.Enable`や物理の設定）と、ロールバック予測の使い方を紹介します。
> 対象: UE6 開発版（main、2026-11）

## 何をするものか

固定の時間ステップで動く、ネットワーク物理の仕組みです（Experimental、デフォルトで無効）。ゲームスレッドとChaosの物理をまとめてロールバックして、再シミュレーションするクライアント予測のプラグインです。

サーバーの状態と予測した状態を比べて、ずれていればロールバックしてやり直します。これは物理とゲームプレイの両方が対象です。Enhanced Inputの入力もフレームごとに記録してレプリケートし、やり直すときに再生します。さらに、クライアントのティックのずれを合わせるために、時間の進む速さを少し変えます。

| プラグイン | 役割 | 有効化 |
|---|---|---|
| Cadence | 本体 | 有効にできる |
| CadenceInput | 入力の記録と再生。Cadenceの依存で一緒に有効になる | 同上 |
| CadenceSceneGraph | Scene GraphのentityとVerseの`<predicts>`変数のレプリケーションと補正 | ソースからビルドした環境では、依存を解決できず有効にできない |

## 使い方

1. `.uproject`でCadenceを有効にして、エディタを再起動します。
2. プロジェクト設定をそろえます。
   - `Physics Prediction > Enable Physics Prediction`をON（OFFだと補正されません）
   - デフォルトのフレームモデルでは`Tick Physics Async`もON
   - `p.ForceDisableAsyncPhysics`は0
   - PIEの固定FPS（ServerFixedFPS / ClientFixedFPS）は使いません
3. CVar `cadence.Enable 1`にしてPIEを始めます。

```ini
; DefaultEngine.ini
[SystemSettings]
cadence.Enable=1
```

設定ファイルに書く場合はこのような形です。

設定のチェックは、ワールドのBeginPlayの時点で行われます。もし足りない場合は、理由を1行ずつ出して「通常のTickのまま」動きます。落ちないので、効いていないことに気づきにくい所です。

状態は`cadence.Debug.DumpState`（ログ）か`cadence.Debug.OnScreen`（画面）で見られます。なお、サブシステムができるのはGameとPIEのワールドだけで、エディタのワールドにはありません。

### 2つのフレームモデル（`cadence.FrameModel`）

| 値 | 名前 | 動き |
|---|---|---|
| 1（デフォルト） | VariableFrame | エンジンの1フレームで`World->Tick`を1回。物理は非同期の固定ステップ |
| 0 | FixedSubTick | 1フレームで固定dtの`World->Tick`をN回実行し、物理の1ステップと1対1にする。`MaxPhysicsDeltaTime`は固定dt以上が必要 |

サーバーと全クライアントで、同じ値にそろえてください。

### 主なCVar

| CVar | デフォルト | 意味 |
|---|---|---|
| `cadence.Enable` | 0 | 全体のスイッチ |
| `cadence.FrameModel` | 1 | 上の表 |
| `cadence.FixedDeltaTime` | 1/30 | 固定ステップの秒数 |
| `cadence.MaxSubstepsPerOuterFrame` | 8 | 固定サブティックの1フレームの上限。超えた分は捨てる |
| `cadence.VariableFrame.ResimAlways` | 1 | サーバーの状態が届くたびにロールバックする。0はしきい値を超えたときだけ |
| `CadenceInput.EnableRecording` | 1 | 入力の記録 |

見た目のなめらかさは`cadence.RenderSmoothing.*`で調整します。ティックのずれの調整は`cadence.TickOffset.*`と`cadence.TimeDilation.*`、差のしきい値は`cadence.StateCache.*ThresholdCm`などです。

## 仕組み

エンジンには、ワールドのTickを実行する処理を差し替える仕組みがあり、Cadenceはこれを使います。Cadenceが有効なフレームだけ、通常のTickの代わりにCadenceがTickを実行します。

再シミュレーションはゲームスレッドの1か所から指示します。ゲームプレイと物理ソルバーを、同じフレーム番号にロールバックします。

入力は`UCadencePlayerInput`（`UEnhancedPlayerInput`の派生）が、実行されたEnhanced Inputのデリゲートをフレームごとに記録します。プロジェクト全体で使うなら`DefaultPlayerInputClass`に指定します。1人分だけなら`APlayerController::OverridePlayerInputClass`を使ってあげましょう。

## 落とし穴

有効にしただけでは何も起きません。`cadence.Enable`のデフォルトは0だからです。

また、設定が足りない場合は、PIEは続きますがCadenceは働きません。ログの`REFUSING to enable`の行を確かめてください。

Pythonの`unreal`には、サブシステムのクラスが出ません。`unreal.load_class(None, '/Script/Cadence.CadenceSubsystem')`で取ります。

StandaloneのPIEでは、ティックのずれの値が決まらず`UNASSIGNED`と表示され、再シミュレーションも起きません。予測を試すときは、Client / ServerのPIEを使います。

入力の記録の対象は、Enhanced Inputのアクションのデリゲートだけです。値を毎フレーム読む方式や、旧式の軸入力は記録されません。記録を始めたあとのバインドの追加や解除も反映されないので注意してください。

## 関連

- [EnhancedInput](EnhancedInput.md)
- [Chaos](Chaos.md)
- [Mover](Mover.md)
- [Iris](Iris.md)
