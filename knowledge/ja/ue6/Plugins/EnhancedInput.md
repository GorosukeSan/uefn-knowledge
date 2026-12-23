# EnhancedInput: トリガー・優先度・入力の注入（UE6）

> 要約: 長押しを途中で離すと`Completed`が来ない、同じキーの片方が反応しない、といったEnhancedInputのはまり所と使い方を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

UE6でも標準の入力システムです。「ジャンプ」などの論理的な操作を**InputAction**（値の型はbool / float / Vector2D / Vector）として作ります。キーとの割り当ての束は**InputMappingContext**（IMC）にまとめます。IMCは優先度をつけて足し引きできます。

いつ成立とするか（押した瞬間、長押し、タップなど）は**トリガー**で決めます。値の加工（デッドゾーン、反転、軸の入れ替えなど）は**モディファイア**の役目です。

プラグインは正式版で、既定で有効になっています。

## 使い方

### IMCを足してバインドする（C++）

```cpp
// PlayerController 側。IMC_Game / IA_Jump はアセット参照のプロパティ
if (auto* Input = ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(GetLocalPlayer()))
{
    Input->AddMappingContext(IMC_Game, /*Priority=*/0);
}

// SetupInputComponent 内
auto* Component = CastChecked<UEnhancedInputComponent>(InputComponent);
Component->BindAction(IA_Jump, ETriggerEvent::Started,   this, &AMyController::StartJump);
Component->BindAction(IA_Jump, ETriggerEvent::Completed, this, &AMyController::StopJump);
```

PlayerControllerでIMCを足して、ジャンプの開始と終了をバインドする例です。このコードは試して確認していません。

### イベントの意味

| ETriggerEvent | いつ出るか |
|---|---|
| Started | 判定が始まった |
| Ongoing | 判定中（長押しの閾値に届く前など） |
| Triggered | 成立。**成立している間は毎ティック** |
| Completed | 成立していた状態が終わった |
| Canceled | 成立する前に中断した |

気をつけたいのは、`Triggered`が押した瞬間の1回ではないことです。トリガーの無いキーを0.5秒押すと、30 FPSでTriggeredが約16回、StartedとCompletedは1回ずつでした。

### よくある操作の作り方

| 作りたいもの | 設定 |
|---|---|
| 押した瞬間に1回 | `Pressed`トリガー、または`Started`イベント |
| 長押しで溜める | `Hold`（`bIsOneShot`をtrue）。`Triggered`で完了、`Canceled`で中止 |
| 同じキーの短押しと長押し | アクションを2つに分け、`Tap`と`Hold`を付ける |
| 2回タップ | `Repeated Tap` |
| Shift + キー | Shiftのアクションを作り、本体に`Chorded Action` |
| WASDを1つの2D値に | WにSwizzle、SにSwizzleとNegate、AにNegate |

Holdを閾値0.5秒で試すと、0.2秒で離した場合はStarted 1、Canceled 1でした。0.8秒だと閾値を超えた後は毎ティックTriggeredが出て、離すとCompletedが1回です。

長押しを途中で離すと`Completed`ではなく`Canceled`になります。`Completed`だけを受けていると、途中で離した分を取りこぼすというわけです。

もしWとSを同時に押して相殺したい場合は、アクションの`AccumulationBehavior`を`Cumulative`にしてください。既定は、絶対値が大きいほうを採ります。

### テスト・自動化で入力を流す

コンソールでは、アクションなら`Input.+action IA_Move X=0 Y=1`と`Input.-action IA_Move`です。キーなら`Input.+key SpaceBar`と`Input.-key SpaceBar`が使えます。2Dの値は`X= Y=`の形で書いてください。`0 1`と書くとfalse扱いになって発火しません。

コンソールは最初のPlayerControllerを使うので、PIEのワールドで実行します。MCPの`ConsoleToolset.RunConsoleCommand`はエディタのワールドで実行されるので、効きません。

C++なら、1フレームだけは`InjectInputForAction`、継続させるなら`StartContinuousInputInjectionForAction`と`Stop...`です。

MCPの場合は、ExperimentalのInputToolsetを有効にすると、`ApplyInput`でアクションかキーを指定の秒数だけ押せます。PIEかスタンドアロンの実行中だけ使えます。Hold系は秒数を閾値以上にしてあげましょう。

なお、Pythonの`inject_input_for_action`は値が作れないため、発火しません。

## 仕組み

`AddMappingContext`の`Priority`は、**大きいほど優先**です。高いほうのアクションの`bConsumeInput`（既定true）によって、同じキーの低いほうは処理されません。

追加したIMCが反映されるのは、次のフレームからです（`bForceImmediately`で即時）。モディファイアは「キー割り当て側 → アクション側」の順に掛かります。

アクションに直接注入した値には、キー割り当て側のモディファイアは掛かりません。アクション側のトリガーは効きます。

リマップしたい場合は、アクションに`PlayerMappableKeySettings`（重複しない`Name`）を設定して、IMCを`UEnhancedInputUserSettings`に登録します。`MapPlayerKey`のあとは`SaveSettings`してください。

`showdebug enhancedinput`で、状態を画面に出すこともできます。

### UE6での非推奨

| 版 | 対象 | 代わり |
|---|---|---|
| 5.7 | `UInputMappingContext::Mappings` | `DefaultKeyMappings` |
| 5.8 | Comboトリガー一式 | 組み合わせかゲーム側の状態管理で作る |
| 5.9 | `bShouldBeIgnored` | `AddIgnoredKey` / `IsKeyIgnored` |
| 6.0 | `InitalizeUserSettings`（綴り誤り） | `InitializeUserSettings` |

## 落とし穴

IMCを足した直後、押しっぱなしのキーは一度離すまで無視されます。これはboolのアクションの場合で、`bIgnoreAllPressedKeysUntilRelease`が既定trueだからです。

`Scalar`や`Scale By Delta Time`をboolのアクションに付けると、ensureの警告が出ます。

ポーズ中にも反応させたいアクションは、`bTriggerWhenPaused`をtrueにします。また、長押しの時間は、既定ではスローモーションの影響を受けません（`bAffectedByTimeDilation`がfalse）。

設定の`DefaultMappingContexts`はゲーム本体のコンテンツ向けです。プラグイン内のIMCは、コードで足してあげましょう。

## 確認したこと
- エディタで確認（PIE）: Triggeredなどのイベントの回数、Holdを0.2秒と0.8秒で押したときの違い。
- エディタで確認（PIE）: コンソールの2Dの値の書き方、MCPの`ConsoleToolset.RunConsoleCommand`が効かないこと、`ApplyInput`の使い方。
- エディタで確認（PIE）: Pythonの`inject_input_for_action`が発火しないこと、優先度、直接注入した値にキー割り当て側のモディファイアが掛からないこと。
- 未検証: C++のバインドの例。

## 関連

- [CommonUI](CommonUI.md)
- [GameplayAbilities](GameplayAbilities.md)
- [Cadence](Cadence.md)
