# Scene Graph Input（entity が入力を scene_event で受ける。v44.00 では experimental）

> 要約: メニューとゲーム操作が同じ入力を取り合って困る人向けに、entityが入力をイベントで受けるScene Graph Inputの使い方と注意点を紹介します。v44.00では`@experimental`なので、公開する島では使えません。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（v44.00 の digest の宣言とリリースノート。実行時の挙動は確かめていない）

## 何が変わるのか

これまでの入力は、`GetPlayerInput[Player]`、`AddInputMapping`、`GetInputEvents(Action)`と進んで、各イベントをAwaitやSubscribeする形でした。そのため、メニューやHUDとゲーム操作が同じ入力を取り合う場合の順番は、自分で管理するしかありませんでした。

Scene Graph Inputでは、`player_input.Subscribe(entity, 優先度)`で購読すると、入力がscene_eventとしてentityに届きます。優先度の高い順に配られて、受け手がconsumeすれば、下に流さないこともできます。

場所は`/Verse.org/Input`で、`@available{MinUploadedAtFNVersion := 4400}`と`@experimental`が付いています。v43.12まではUEFNにありませんでした。

公開する島では使えないので、公開する場合は、これまでの`GetInputEvents`の購読を使ってください。

## 使い方

### 1. 宣言（digest（v44.00））

| 宣言 | 内容 |
|---|---|
| `player_input.Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable` | Eにこのプレイヤーの入力の`input_event`を届けます。Priorityの大きい順に配り、同じPriorityは購読した順です。cancelするまで続きます。Eがシーンの外にいる間は届かず、戻れば購読し直さなくても届きます |
| `player_input.AddMapping<public>(InputMapping)<transacts>:cancelable` | input_mappingを有効にします。呼ぶたびに1つ保持して、全部の保持が外れるまで有効のままです。cancelで外れるのは、その呼び出しの分だけです。`RemoveInputMapping`では、この保持は外れません |
| `input_event(t) := class<epic_internal>(scene_event)` | `Player`、`Action:input_action(t)`、`Value:t`、`Phase:input_evaluation_phase`、`ElapsedSeconds` |
| `logic_input_event` / `float_input_event` / `vector_input_event` | 受けるときはこの3つにキャストします。総称の`input_event(t)`には直接マッチできません |
| `input_evaluation_phase` | `BeginDetect` → `DetectionOngoing` → `TriggerActivation`または`CancelActivation` → `EndDetect`の順です（ほとんどの「押したら」はTriggerActivationです） |
| `InputPriorities` | `Modal`（確認ダイアログ）> `Menu`（ポーズ・インベントリ等）> `HUD`（ラジアルメニュー・クイックスロット）> `Game`（ゲーム操作。最低）。間が広く取ってあるので、自分の優先度を挟めます |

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

メニューを開くときに購読とmappingを取って、閉じるときに両方cancelする例です。押されたら`OnReceive`がtrueを返してconsumeするので、下の優先度には届きません。

購読と`AddMapping`はcancelableを返すので、開いている間だけ持っておきます。閉じるときや終了のときにCancelしてください（[SubscriptionAndCancelables](SubscriptionAndCancelables.md)と同じ扱いです）。

`AddMapping`は参照カウントなので、複数の画面が同じmappingを使っても大丈夫です。先に閉じた側が、相手の分まで外すことはありません。これまでの`AddInputMapping` / `RemoveInputMapping`とは混ぜないでください。

### 3. 既知の制限（リリースノート（v44.00））

experimentalなので、使った島は公開できません。イベントはサーバーでだけ届きます。

consumeしても、移動やジャンプのようなFortnite側の操作は止まりません。止めたい操作は、別の手段で無効にしてください。

入力アクションを`=`で比べると、同じアクションでも失敗することがあります。受けるcomponentごとに扱うアクションを分けるなど、比較に頼らない形にしましょう。

また、`Move`の`Left`成分は、右へ動かすと正の値になります。UEの「右が正」のままです（[01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)の7と同じです）。

### 4. 公式ドキュメントの補足（公式ドキュメント。実機では見ていない）

まず**consumeは、1つのイベント（1つのphase）にだけ効きます。** `TriggerActivation`をconsumeしても、同じ押下の他のphaseは下の優先度に届きます。完全に塞ぎたい場合は、全phaseをconsumeしてください。

consumeしたイベントは、`GetInputEvents`のdelegateにも届きません。押した・離したで状態を持つ処理がある場合は、`EndDetect`をconsumeしないでください。

**押下1回で1度だけ反応したい場合は、`BeginDetect`です。** `Character.Jump`の`TriggerActivation`は、押したとき（`Value`がtrue）と離したとき（false）の2回来ます。ライフサイクルは`BeginDetect`で始まり、発動した場合は`EndDetect`、しなかった場合は`CancelActivation`で終わります。

**`AddMapping`の最後の保持をcancelすると、そのmappingはプレイヤーから外れます。** 標準の`Character.TraversalMapping`も同じで、外すと移動もジャンプもできなくなります。`Character`モジュールのmappingの保持は、プレイ中は外さないでください。

mappingの中の、**名前の無いアクションのイベントも来ます。** 必ず`Event.Action`を確かめて振り分けてください。mappingの優先度は設定できません。

購読の寿命にもクセがあります。entityを`RemoveFromParent()`すると受信は止まりますが、購読は残るので、戻せばまた受けます。`cancel`は2回呼んでも、プレイヤーが去った後に呼んでも安全です。

**entityとその子の両方を購読しないでください。** イベントは購読したentityから下へ流れるので、子が2回受けることになります。

`PlayerRemovedEvent`は、セッション開始時にも来ることがあります。後片付けの前に、`not Player.IsActive[]`を確かめてください。

Fortniteの標準操作でだけ有効なアクションは、そのアクションを含むmappingを`AddMapping`で有効にしないと、購読に何も届きません。

ほかに、パケット落ちで入力が欠ける件なども、v44.00で修正が告知されています。

一つ要確認の点があります。公式の例は`Event.Action = Character.Jump`と、アクションを`=`で比べています。3の「`=`で比べると失敗することがある」と食い違っています。

## やりがちな失敗

公開する島で、Scene Graph Inputを前提にUIの入力を組まないようにしましょう。consumeすればFortniteの操作も止まる、と考えるのも誤りです。

入力アクションを`=`で比べて振り分けるのは避けてください。`AddMapping`のcancelableを捨てて、`RemoveInputMapping`で外そうとしても、保持は外れません。

## 確認したこと
- このページの内容は、公式ドキュメント（v44.00のdigestの宣言とリリースノート）が元です。実行時の挙動は確かめていません。
- コードは型チェック済みです（v44.00）。
- 要確認: 入力アクションを`=`で比べたときの扱い。制限の記載と公式の例が食い違っています。

## 関連
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
