# Scene Graph Input（entity が入力を scene_event で受ける。v44.00 では experimental）

> 要約: v44.00 で入った Scene Graph Input の使い方と注意点。`player_input.Subscribe(entity, 優先度)` で entity を購読させ、component の `OnReceive` で `logic_input_event` などを受け、優先度の高い受け手が consume して下に流さない。v44.00 では `@experimental` で公開する島では使えないので、公開する島では従来の `GetInputEvents` の購読を使う。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（v44.00 の digest の宣言とリリースノート。実行時の挙動は確かめていない）

## 問題 / 背景
- 従来の入力は `GetPlayerInput[Player]` → `AddInputMapping` → `GetInputEvents(Action)` の各イベントを Await / Subscribe する形で、画面（メニュー・HUD）とゲーム操作が同じ入力を取り合うときの順番は自分で管理するしかなかった。
- v44.00 で、入力を scene_event として entity に届け、優先度順に配って consume で止める仕組みが入った（`/Verse.org/Input`。`@available{MinUploadedAtFNVersion := 4400}`、`@experimental`）。v43.12 までは UEFN に無かった。

## 解決策

### 1. 宣言（digest（v44.00））
| 宣言 | 内容 |
|---|---|
| `player_input.Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable` | E にこのプレイヤーの入力の `input_event` を届ける。Priority の大きい順に配り、同じ Priority は購読した順。cancel するまで続く。E がシーンの外にいる間は届かず、戻れば購読し直さなくても届く |
| `player_input.AddMapping<public>(InputMapping)<transacts>:cancelable` | input_mapping を有効にする。呼ぶたびに 1 つ保持し、全部の保持が外れるまで有効のまま。cancel で外れるのはその呼び出しの分だけ。`RemoveInputMapping` ではこの保持は外れない |
| `input_event(t) := class<epic_internal>(scene_event)` | `Player`、`Action:input_action(t)`、`Value:t`、`Phase:input_evaluation_phase`、`ElapsedSeconds` |
| `logic_input_event` / `float_input_event` / `vector_input_event` | 受けるときはこの 3 つにキャストする。総称の `input_event(t)` には直接マッチできない |
| `input_evaluation_phase` | `BeginDetect` → `DetectionOngoing` → `TriggerActivation` または `CancelActivation` → `EndDetect`（ほとんどの「押したら」は TriggerActivation） |
| `InputPriorities` | `Modal`（確認ダイアログ）> `Menu`（ポーズ・インベントリ等）> `HUD`（ラジアルメニュー・クイックスロット）> `Game`（ゲーム操作。最低）。間が広く取ってあるので、自分の優先度を間に挟める |

### 2. 受け方
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Input }
using { /Verse.org/Assets }

# 受け手の component（1 人用の簡易例）。OnReceive が true を返すと consume され、下の優先度には届かない
menu_input_component<public> := class<final_super>(component):
    @editable
    MenuMapping:?input_mapping = false

    var Subs:[]cancelable = array{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := logic_input_event[SceneEvent], E.Phase = input_evaluation_phase.TriggerActivation):
            HandlePress(E.Player)
            return true
        false

    HandlePress(Player:player):void =
        Close()

    # 呼ぶ側: メニューを開く処理から呼ぶ。購読と mapping の保持を取る
    Open<public>(Player:player):void =
        if (Input := GetPlayerInput[Player], Mapping := MenuMapping?):
            set Subs = array{Input.Subscribe(Entity, InputPriorities.Menu), Input.AddMapping(Mapping)}

    # 閉じるときに両方 cancel する
    Close<public>():void =
        for (S : Subs):
            S.Cancel()
        set Subs = array{}
```
（型チェック済み・v44.00）
- 購読と `AddMapping` は cancelable を返すので、開いている間だけ持ち、閉じる・終了時に Cancel する（[SubscriptionAndCancelables](SubscriptionAndCancelables.md) と同じ扱い）。
- `AddMapping` は参照カウントなので、複数の画面が同じ mapping を使っても、先に閉じた側が相手の分まで外さない。従来の `AddInputMapping` / `RemoveInputMapping` と混ぜない。

### 3. 既知の制限（リリースノート（v44.00））
- experimental なので、使った島は公開できない。
- イベントはサーバーでだけ届く。
- consume しても Fortnite 側の操作（移動・ジャンプなど）は止まらない。止めたい操作は別の手段で無効にする。
- 入力アクションを `=` で比べると、同じアクションでも失敗することがある。アクションの判定は、受ける component ごとに扱うアクションを分けるなど、比較に頼らない形にする。
- `Move` の `Left` 成分は、右へ動かすと正の値になる（UE の「右が正」のまま。[01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md) の 7 と同じ）。

## アンチパターン
- 公開する島で Scene Graph Input を前提に UI の入力を組む（v44.00 では experimental）。
- consume すれば Fortnite の操作も止まると考える。
- 入力アクションを `=` で比べて振り分ける。
- `AddMapping` の cancelable を捨てて、`RemoveInputMapping` で外そうとする（保持は外れない）。

## 関連
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
