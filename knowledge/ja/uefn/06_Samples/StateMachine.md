# 待機・プレイ中・結果をきれいに切り替える

> 要約: ゲームの流れが増えてきて、「今どの状態か」のフラグが絡まってきたときに使う、状態の切り替えの形です。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲームの状態。同時に成り立たないものは 1 つの enum にする
game_phase := enum:
    Waiting
    Playing
    Result

phase_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    PlaySeconds:float = 60.0

    @editable
    ResultSeconds:float = 5.0

    WaitingText<localizes>:message = "ボタンで開始"
    PlayingText<localizes>:message = "ゴールを目指せ"
    ClearText<localizes>:message = "クリア"
    TimeUpText<localizes>:message = "時間切れ"

    var Cleared:logic = false

    OnBegin<override>()<suspends>:void =
        var Phase:game_phase = game_phase.Waiting
        loop:
            set Phase = RunPhase(Phase)

    # 今の状態の処理を最後まで行い、次の状態を返す
    RunPhase(Phase:game_phase)<suspends>:game_phase =
        case (Phase):
            game_phase.Waiting => RunWaiting()
            game_phase.Playing => RunPlaying()
            game_phase.Result => RunResult()

    RunWaiting()<suspends>:game_phase =
        MessageDevice.Show(WaitingText, ?DisplayTime := 0.0)
        StartButton.InteractedWithEvent.Await()
        game_phase.Playing

    RunPlaying()<suspends>:game_phase =
        MessageDevice.Show(PlayingText, ?DisplayTime := 0.0)
        set Cleared = false
        race:
            block:
                GoalTrigger.TriggeredEvent.Await()
                set Cleared = true
            Sleep(PlaySeconds)
        game_phase.Result

    RunResult()<suspends>:game_phase =
        if (Cleared?):
            MessageDevice.Show(ClearText, ?DisplayTime := ResultSeconds)
        else:
            MessageDevice.Show(TimeUpText, ?DisplayTime := ResultSeconds)
        Sleep(ResultSeconds)
        game_phase.Waiting
```

## 全体の流れ
1. ゲームの状態を`game_phase`の値1つで表します。
2. `OnBegin`の`loop`は、`RunPhase`が返した値を次の状態にして回り続けます。
3. `RunPhase`は`case`で、状態ごとの関数へ振り分けます。
4. 各関数は、その状態でやることと待つことを済ませてから、次の状態を返します。

状態を切り替える場所が「関数の戻り値」の1か所だけなので、途中のどこかで書き換わる心配がありません。どこからどこへ進むかは、各関数の最後の行を読めば分かります。

## 解説
### 同時に成り立たないものは1つのenumにする
```verse
# 断片
game_phase := enum:
    Waiting
    Playing
    Result
```
「開始したか」「終わったか」を`logic`で何本も持つと、両方trueのような、あり得ない組み合わせが作れてしまいます。enumなら状態はいつも1つで、組み合わせを確かめるコードも要りません。

### 次の状態を戻り値にする
```verse
# 断片
        var Phase:game_phase = game_phase.Waiting
        loop:
            set Phase = RunPhase(Phase)
```
`Phase`はメンバーではなく`OnBegin`のローカル変数です。ほかの処理から書き換えられないので、遷移は必ずこの代入を通ります。各状態の関数は`<suspends>`で、中で待っている間は`loop`も先へ進みません。

### caseに全部の値を書いて、_を置かない
```verse
# 断片
        case (Phase):
            game_phase.Waiting => RunWaiting()
            game_phase.Playing => RunPlaying()
            game_phase.Result => RunResult()
```
`<open>`でないenumは、全部の値を書けば`_`が要りません。状態を足して腕を書き忘れると`case`が失敗しうる式になり、この関数は失敗コンテキストではないのでコンパイルで止まります（[case](../../verse-language/case.md)）。`_`で受けてしまうと、この検出が効かなくなります。

`if`と`else if`で比べていく書き方にも同じ弱点があります。同じ値で分かれる分岐は`case`が向いています。

### 待ち受けは、その状態の関数の中にだけ置く
`Subscribe`でボタンを購読すると、ハンドラはどの状態でも呼ばれるので、先頭で状態を確かめるコードが要ります。`Await`をその状態の関数に置けば、ほかの状態の間は誰も待っていないので、プレイ中に押しても何も起きません。

その代わり、待っていないときの操作はためておかれません。結果の表示中に押されたボタンは、次の待機には持ち越されないということです（[eventとtask](../01_VerseLanguage/EventAndTaskSemantics.md)）。

### ゴールと時間切れはraceで競わせる
```verse
# 断片
        race:
            block:
                GoalTrigger.TriggeredEvent.Await()
                set Cleared = true
            Sleep(PlaySeconds)
```
先に終わった腕が勝ち、負けた腕は取り消されます。ゴールしたら残り時間の`Sleep`が止まり、時間切れならゴールの待ち受けが止まるので、遅れて踏んだゴールが次のゲームに効くことがありません（[race](../../verse-language/race.md)）。

結果は`set Cleared = true`で残します。時間切れの側は何も書かないので、`race`の直前で`false`に戻しておく必要があります。これを忘れると、2回目は時間切れでも前回のクリアが残ります。

### 結果に関係ない行は、分岐の外に置く
`RunResult`の`if (Cleared?):`で分けるのは、出す文だけです。`Sleep`と次の状態を返す行は結果に関係なく必ず行うので、分岐の外に1回だけ書きます。両方の枝に書くと、結果の種類を足したときに、待ち忘れる枝ができます。

## 置き方
1. このdeviceを置き、ボタン・トリガー・HUDメッセージの仕掛けを1つずつ置きます。
2. StartButtonにボタン、GoalTriggerにゴール地点のトリガー、MessageDeviceにHUDメッセージを入れます。
3. PlaySecondsとResultSecondsで、制限時間と結果を見せる時間を決めます。

## 「こうしたい」のとき
### 状態を足したい
```verse
# 断片: 開始前のカウントダウンを足す。enum に Countdown を加え、case にも 1 行足す
    RunCountdown()<suspends>:game_phase =
        Sleep(3.0)
        game_phase.Playing
```
RunWaitingが返す先をCountdownにすれば、間に挟まります。ほかの状態の関数は触らなくて済みます。

### どの状態からでもやり直したい
```verse
# 断片: どの状態からでも中止できるようにする。OnBegin を差し替える
    @editable
    ResetButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        var Phase:game_phase = game_phase.Waiting
        loop:
            race:
                set Phase = RunPhase(Phase)
                block:
                    ResetButton.InteractedWithEvent.Await()
                    set Phase = game_phase.Waiting
```
状態の処理と中止ボタンをraceで競わせています。ボタンが勝つと実行中の状態は取り消されて、待機に戻ります。

## 気をつけること
raceで取り消された処理の後ろに書いた片付けは実行されません。出したUIや止めた操作は[defer](../../verse-language/defer.md)で戻してください。

RunPlayingの中で別の処理をspawnすると、状態が変わっても動き続けます。状態と一緒に止めたい処理は、raceやsyncの中に書いてください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動きと、断片のコード。

## 関連
- [case](../../verse-language/case.md)
- [race](../../verse-language/race.md)
- [制限時間とタイム計測](TimeAttack.md)
