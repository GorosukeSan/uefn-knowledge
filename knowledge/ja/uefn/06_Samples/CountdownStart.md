# 人数がそろったらカウントダウンして開始する

> 要約: 全員が入る前にゲームが始まってしまう、というときに使います。決めた人数がそろうまで待ってから数え始め、途中で足りなくなったら待ち直します。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

countdown_start_device := class(creative_device):

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    # カウントが 0 になったら鳴らすトリガー
    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    MinPlayers:int = 2

    @editable
    CountdownSeconds:int = 10

    CountText<localizes>(Seconds:int):message = "開始まで {Seconds}"
    WaitText<localizes>:message = "参加者を待っています"

    # 人数が足りている間だけ成功する
    HasEnoughPlayers()<transacts><decides>:void =
        GetPlayspace().GetPlayers().Length >= MinPlayers

    WaitForPlayers()<suspends>:void =
        loop:
            if (HasEnoughPlayers[]):
                break
            MessageDevice.Show(WaitText, ?DisplayTime := 1.0)
            Sleep(1.0)

    # 最後まで数えられたら true、途中で人数が割れたら false
    RunCountdown()<suspends>:logic =
        var Remaining:int = CountdownSeconds
        loop:
            if (not HasEnoughPlayers[]):
                return false
            if (Remaining <= 0):
                return true
            MessageDevice.Show(CountText(Remaining), ?DisplayTime := 1.0)
            Sleep(1.0)
            set Remaining -= 1

    OnBegin<override>()<suspends>:void =
        loop:
            WaitForPlayers()
            Completed := RunCountdown()
            if (Completed?):
                break
        StartTrigger.Trigger()
```

## 全体の流れ
1. `WaitForPlayers`が、人数がそろうまで1秒ごとに調べます。
2. `RunCountdown`が、1秒ずつ数えながら人数を見直し、数え切れたかを`logic`で返します。
3. 割れていたら`OnBegin`の`loop`で1に戻り、数え切れたら`StartTrigger`を鳴らします。

「待つ」と「数える」を別の関数にしたのは、やり直しを1か所で書くためです。`OnBegin`の`loop`を読めば、開始の条件が全部わかります。

## 解説
### 「人数が足りる」を失敗する関数にする
```verse
# 断片
    HasEnoughPlayers()<transacts><decides>:void =
        GetPlayspace().GetPlayers().Length >= MinPlayers
```
`logic`を返す関数にもできますが、`<decides>`にすると、呼ぶ側は`HasEnoughPlayers[]`と`not HasEnoughPlayers[]`の両方を、そのまま条件に書けます。本体は比較の1行だけで、成り立たなければ失敗です。

`<decides>`と並べて`<transacts>`を書くのは、`GetPlayers`が`<transacts>`で、`if`の条件から呼ぶ関数は巻き戻せる必要があるためです（[decides](../../verse-language/decides.md)）。

`GetPlayers`が返すのは人間のプレイヤーだけです。AIも人数に入れたい場合は`GetParticipants`を使います。

### 数え切れたかを、戻り値で返す
```verse
# 断片
            if (not HasEnoughPlayers[]):
                return false
            if (Remaining <= 0):
                return true
```
2つの`if`は返す値が逆なので、1つの条件にはまとめられません。どちらも`return`で抜けるため、`else if`でつながなくても、両方が動くことはありません。

並べる順番には意味があります。最後の1秒の間に人が抜けると、「人数が足りない」と「残り0」が同時に成り立ちます。先に0を調べると、足りないまま開始してしまうので、人数を先に見ます。

`return`は`loop`ごと関数を抜けます。この`loop`は`return`でしか抜けず、後ろに戻り値を書かなくても型チェックを通ります。`break`で抜ける形に変えるなら、`loop`の後ろに返す値を書いてください（[loop](../../verse-language/loop.md)）。

### 結果は一度受けてから調べる
```verse
# 断片
            Completed := RunCountdown()
            if (Completed?):
                break
```
`if (RunCountdown()?)`と1行にはできません。`if`の条件は失敗コンテキストで、待つ関数（`<suspends>`）は呼べず、V3512になります。先に本体で呼んで、`logic`を受けてから`?`で調べます（[suspends](../../verse-language/suspends.md)）。

`WaitForPlayers`のほうは戻り値がいりません。戻ってきたこと自体が「そろった」の合図です。

### 数えている間も、毎秒確かめる
人数の確認を最初の1回だけにすると、数えている間に誰かが抜けても、そのまま始まります。`RunCountdown`が数え直しではなく`false`を返して終わるので、次は「待つ」からやり直しになり、待っている表示も自然に戻ります。

抜けた瞬間を退出イベントで受ける手もありますが、その場合はイベントと数える処理の間で、中止の合図を受け渡すことになります。1秒ごとの表示がすでにあるので、そのついでに調べるほうが短く済みます。

### 秒数はぴったりではない
`Sleep(1.0)`は、1秒が過ぎた後の更新で戻ります。10回重ねると、`Sleep(10.0)`を1回呼ぶより少し長くなります（[同フレームの処理順とSleep](../01_VerseLanguage/FrameTimingAndSleep.md)）。画面の数字を1つずつ減らすカウントダウンなら困りませんが、同じ秒数の`Sleep`と競わせる場合は、どちらが先に終わるかに気をつけてください。

## 置き方
1. このdeviceをレベルに1つ置きます。
2. HUDメッセージの仕掛けを置いて、`MessageDevice`に入れます。
3. トリガーの仕掛けを置いて`StartTrigger`に入れ、開始時に動かしたい仕掛けをつなぎます。
4. `MinPlayers`と`CountdownSeconds`を決めます。

## 「こうしたい」のとき
### 一定時間たったら少人数でも始めたい
```verse
# 断片: OnBegin を差し替える。待ち時間の上限を足す
    @editable
    MaxWaitSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        race:
            loop:
                WaitForPlayers()
                Completed := RunCountdown()
                if (Completed?):
                    break
            Sleep(MaxWaitSeconds)
        StartTrigger.Trigger()
```
`race`で「そろって数え終わる」と「上限の時間」を競わせています。先に終わった方が勝ち、もう片方は次に待つ所で止まります（[race](../../verse-language/race.md)）。上限は`OnBegin`からの時間なので、数えている途中でも、時間が来れば人数に関係なく始まります。

### 数え始めたら止めたくない
```verse
# 断片: RunCountdown を差し替える。数え始めたら人数が減っても止めない
    RunCountdown()<suspends>:logic =
        var Remaining:int = CountdownSeconds
        loop:
            if (Remaining <= 0):
                return true
            MessageDevice.Show(CountText(Remaining), ?DisplayTime := 1.0)
            Sleep(1.0)
            set Remaining -= 1
```
人数の確認を外しただけです。抜けても困らないゲームなら、こちらが分かりやすいです。

## 気をつけること
`OnBegin`の時点では、まだ全員がそろっていないことがあります。そのため、最初の1回だけ人数を調べて終わりにせず、繰り返し調べています。参加の拾い方は[プレイヤー参加とラウンド境界のライフサイクル](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)にまとめています。

仕掛けの`@editable`に何も入れないと、呼んでも何も起きません。置き方の2と3は忘れずに確認してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [先取点で勝ち](RoundScore.md)
- [プレイヤー参加とラウンド境界のライフサイクル](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
