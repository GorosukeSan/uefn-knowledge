# race / sync / branch の使い方とハマりどころ

> 要約: `race` は最初に終わった枝が勝ち、他の枝をキャンセルする。待機関数が「前提が取れず即 return」すると race 全体が即終了する事故が起きるので、待機関数は失敗時に `Sleep(Inf)` で「永遠に勝たない」ようにする。勝者の値を受け取って race の外で後処理する。並行処理の構造を書くときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- race の枝の待機関数（`AwaitPlayerEliminated` 等）が、`GetFortCharacter[]` の失敗・デバイス未設定・入力取得失敗で何も待たずに完了すると、相手の枝（ゲーム本体など）が即キャンセルされ、ゲームがすぐ終わる。
- race の枝の中で UI を Hide すると、`HiddenEvent` を待つ別の枝が先に完了し、後続処理が打ち切られる。
- ループする子処理を for の中で順に Await すると、永久ループする要素で後続が止まり、外から止められない。
- Verse の `race` は静的に書いた式しか並べられず、配列の要素数ぶんの race を直接書けない。

## 解決策
### 1. race に入れる待機関数は「失敗時に Sleep(Inf)」
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }

survival_round_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                spawn{ReportRound(Player)}   # プレイヤーごとに並行して走らせる

    ReportRound(Player:player)<suspends>:void =
        Survived := RunRound(Player)
        if (Survived?):
            Print("生き残った")
        else:
            Print("撃破された")

    # 戻り値: 時間いっぱい生き残れば true
    RunRound(Player:player)<suspends>:logic =
        race:
            block:
                Sleep(60.0)
                true
            block:
                AwaitEliminated(Player)
                false

    AwaitEliminated(Player:player)<suspends>:void =
        if (Character := Player.GetFortCharacter[]):
            Character.EliminatedEvent().Await()
        else:
            Sleep(Inf)   # 前提が取れないなら永遠に勝たない
```
（型チェック済み・v44.00）
「失敗するまで戻らない」契約の `AwaitFail()<suspends>` を持つ抽象 component を作り、条件が無い派生は `Sleep(Inf)` にする設計も有効。失敗条件が1つも無いときは race 自体を省略する。

### 2. race の値で勝者を受け取り、後処理は race の外で

#### どの枝が勝ったかで分ける場合
各枝の最後の式を enum の値にし、race の値として受け取る。後始末と分岐は race を抜けてからする。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# どの枝で終わったかを表す
dialog_choice<public> := enum:
    Closed
    Ok
    Cancel

dialog_component<public> := class<final_super>(component):
    # 画面側が Signal する
    ClosedEvent<public>:event() = event(){}
    OkEvent<public>:event() = event(){}
    CancelEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Choice := AwaitChoice()
        HideDialog()                       # 後始末は race を抜けてから
        case (Choice):
            dialog_choice.Ok => GoNext()
            dialog_choice.Cancel => GoBack()
            dialog_choice.Closed => {}

    # 勝った枝の値が race の値になる
    AwaitChoice()<suspends>:dialog_choice =
        race:
            block:
                ClosedEvent.Await()
                dialog_choice.Closed
            block:
                OkEvent.Await()
                dialog_choice.Ok
            block:
                CancelEvent.Await()
                dialog_choice.Cancel

    HideDialog():void = Print("閉じる")
    GoNext():void = Print("次へ")
    GoBack():void = Print("戻る")
```
（型チェック済み・v44.00）

#### 時間切れを付ける場合
一方の枝を `Sleep` にして、両方の枝で同じ型の値を返す。1 のサンプルの `RunRound` も同じ形。
```verse
# 断片
Cleared := race:
    block{ RunSteps(); true }
    block{ Sleep(TimeLimit); false }
```
NPC の思考ループのような外部 API 待ちには `race{ 行動; Sleep(Interval*2) }` でタイムアウトを付けてハングを防ぐ。

### 3. 長く走る子処理は spawn + race で外から止められるようにする
```verse
using { /Verse.org/Simulation }

# 段階の共通の流れだけを持つ基底。本体は派生の OnBegin
game_phase<public> := class<abstract>:
    # 外から段階を止めるときに Signal する
    EndEvent<public>:event() = event(){}

    # 即時の文脈（ボタンのハンドラなど）から呼べる。すぐ戻る
    Begin<public><final>(Participants:[]agent):void =
        spawn{Run(Participants)}

    Run<private>(Participants:[]agent)<suspends>:void =
        race:
            OnBegin(Participants)   # 派生の本体（永久ループでもよい）
            EndEvent.Await()        # 外からの停止

    OnBegin<protected>(Participants:[]agent)<suspends>:void

# 派生は停止処理を書かずに、本体だけ書く
countdown_phase<public> := class(game_phase):
    OnBegin<override>(Participants:[]agent)<suspends>:void =
        loop:
            Sleep(1.0)
            Print("参加者: {Participants.Length}")
```
（型チェック済み・v44.00）
派生側に停止処理を書かせずに済む。

### 4. sync で「両方完了まで待つ」/ 基底の OnSimulate を残して監視を足す
```verse
# 断片
OnSimulate<override>()<suspends>:void =
    sync:
        (super:)OnSimulate()       # 基底のループ
        WatchCheckpoints()         # 自分の監視
```

### 5. branch で段階内のサブタスクを裏に流す
`branch:` は親の suspends 関数が終わると自動でキャンセルされる。段階内のサブタイマー（「N 秒後に案内文を消す」）に使い、本体は待機を続ける。

### 6. 任意長の配列の「どれか1つ」を待つ: 再帰二分割 race
```verse
using { /Verse.org/Simulation }

race_util<public> := module:
    # Array のどれか 1 つで F が終わるまで待ち、その値を返す
    RaceArray<public>(Array:[]t, F(Element:t)<suspends>:u where t:type, u:type)<suspends>:u =
        if (Array.Length > 1, Mid := Floor(Array.Length / 2), L := Array.Slice[0, Mid], R := Array.Slice[Mid]):
            race:
                RaceArray(L, F)
                RaceArray(R, F)
        else if (First := Array[0]):
            F(First)
        else:
            Sleep(Inf)
            Err("unreachable")   # 戻り値型 u を満たすための到達しない式。digest の Err は Message 引数付き
```
（型チェック済み・v44.00）
`Err()`（引数なし）もビルドは通る（ビルドで確認（v43.00））。ただし digest の宣言は `Err(Message:string)` だけで、実行時の挙動は未確認なので、例は `Err("…")` で書く。

どの要素が勝ったか分かるように、`F` は `tuple(?agent, id)` のように ID を一緒に返すアダプタにする。

### 7. 公式ドキュメントによる補足
- （公式ドキュメント）race は枝を上から順に開始し、ある枝が中断せずに完了するとその場で決着して、後ろの枝は開始されない。1 の事故はこれによる。
- （公式ドキュメント）タイムアウトで `option{V}` と `false` を返す race は、戻り値の型を `?t` と明示する（書かないと `comparable` に広がり `?` で取り出せない）。2 の `Cleared` のように両方の枝の型が揃っていれば問題ない。
- （公式ドキュメント）`rush` は負けた枝をキャンセルしない。race と取り違えない。
- （公式ドキュメント）branch は囲む関数を抜けるとキャンセルされる（5 の裏付け）。最後までやり切る処理は spawn。ループの本体に branch / rush を直接書くと 3552。
- （公式ドキュメント）sync は中断し得る枝が2つ以上必要（3538）。4 の書き方は両方が suspends なので有効。
- （公式ドキュメント）枝に直接書いた `return` は関数全体から戻る。ビルドでは、race が関数の最後の式だと 3534、loop の中の race の枝の `break` は 3581、branch の中の return / break は 3556（ビルドで確認（v43.00）→ [ConcurrencyRules](ConcurrencyRules.md)）。枝には書かず、勝者の値を受けて外で分岐する。
- 詳細 → [ConcurrencyRules](ConcurrencyRules.md)。

## アンチパターン
- 待機関数の失敗分岐を空にする（race が即終了する）。
- race の枝の中で、他の枝の完了条件を満たす操作（Hide, Signal）をする。後始末は race の外で行う（→ 2）。
- `for (X : Items): X.RunForever()` のように逐次 Await する。

## 関連
- [ConcurrencyRules](ConcurrencyRules.md)
- [DeferCleanup](DeferCleanup.md)
- [CompileErrorCodes](CompileErrorCodes.md)
