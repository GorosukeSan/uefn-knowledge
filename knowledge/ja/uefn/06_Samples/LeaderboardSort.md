# 得点の高い順に順位表を出す

> 要約: プレイヤーごとの得点を大きい順に並べて、上位だけを画面に出したいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

# 順位表の 1 行
score_entry := struct:
    Who:player
    Score:int

leaderboard_device := class(creative_device):

    @editable
    ScoreButton:button_device = button_device{}

    @editable
    BoardDevice:hud_message_device = hud_message_device{}

    @editable
    RankLimit:int = 3

    var Scores:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    LineText<localizes>(Rank:int, Who:agent, Score:int):message = "{Rank}位 {Who} {Score}点"
    LineBreak<localizes>:message = "\n"

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ScoreButton.InteractedWithEvent.Subscribe(OnScored)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnScored(Agent:agent):void =
        if (Player := player[Agent]):
            Current := Scores[Player] or 0
            if (set Scores[Player] = Current + 1):
                ShowBoard()

    OnPlayerRemoved(Player:player):void =
        var Kept:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Scores = Kept
        ShowBoard()

    # 点の高い順に並べた一覧を作る
    Ranking()<transacts>:[]score_entry =
        Entries := for (Key -> Value : Scores):
            score_entry{Who := Key, Score := Value}
        SortBy(Entries, IsHigher)

    # 成功したら Left が前に来る
    IsHigher(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score

    ShowBoard():void =
        Lines := for (Index -> Entry : Ranking(), Index < RankLimit):
            LineText(Index + 1, Entry.Who, Entry.Score)
        BoardDevice.Show(Join(Lines, LineBreak), ?DisplayTime := 0.0)
```

## 全体の流れ
1. 開始時に、ボタンの操作とプレイヤーの退出を購読します。
2. 押されたら`Scores`のその人の点を1増やし、`ShowBoard`を呼びます。
3. `Ranking`が`Scores`を`score_entry`の配列に移し、`SortBy`で点の高い順にします。
4. `ShowBoard`が上位だけを行にして、改行でつないで表示します。

持っておくのは点のmapだけで、順位表は表示のたびに作り直します。順位を別に覚えておくと、加点と退出のたびに2つを合わせる必要が出るからです。

## 解説
### 点は押した瞬間の値を読んで足す
```verse
# 断片
            Current := Scores[Player] or 0
            if (set Scores[Player] = Current + 1):
                ShowBoard()
```
初めての人は`Scores[Player]`が失敗するので、`or 0`で0点にします。`ShowBoard`は条件に入れず本体に置いています。表示の呼び出しは巻き戻せないので、条件の中からは呼べません。

### 並べ替えの前に、structの配列へ移す
```verse
# 断片
        Entries := for (Key -> Value : Scores):
            score_entry{Who := Key, Score := Value}
```
`SortBy`が受け取るのは配列です。`for`は本体の値を集めた配列を返すので、mapの「鍵と値」がそのまま1行分のstructになります。2つの値を1つにしておくと、並べ替えた後も名前と点がずれません。

`score_entry`はstructなので値として扱われ、並べ替えた一覧を書き換えても`Scores`には影響しません。

### 比較は「左が前」で成功する関数にする
```verse
# 断片
    IsHigher(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score
```
`SortBy`の比較は`logic`を返す関数ではなく、成功か失敗かで答える`<decides>`の関数です。`<computes>`なので状態には触れず、点の比較のような判定だけを書きます（[decides](../../verse-language/decides.md)）。

同点はどちらも成功しません。`SortBy`は安定ソートなので、そのときは渡した順、つまりmapに入った順が残ります（[SortBy](../../verse-api/UnrealEngine/Temporary/SortBy.md)）。

### 上位の絞り込みはforの条件でする
```verse
# 断片
        Lines := for (Index -> Entry : Ranking(), Index < RankLimit):
            LineText(Index + 1, Entry.Who, Entry.Score)
```
条件から外れた行は本体が実行されず、返る配列にも入りません。本体で`if`に分けると、4位以下のぶんも配列に何か1つ入ってしまいます。`for`は途中で打ち切られるわけではなく、残りの行も条件だけは調べます。人数が少ないので、ここではその手間は気にしていません（[for](../../verse-language/for.md)）。

### 表示の関数には指定子を付けない
`LineText`は引数付きの`message`なので、`<transacts>`や`<computes>`の関数の中では作れません（V3512）。`Ranking`には`<transacts>`を付け、`ShowBoard`は指定子なしのままにしているのはこのためです（[localizes](../../verse-language/localizes.md)）。

行は`message`のまま`Join`でつなぎます。区切りの改行も`message`にする必要があるので、`LineBreak`を用意しています。

### 退出した人は条件で落として作り直す
`OnPlayerRemoved`は、抜けた人以外を新しいmapに入れ直します。残す順に入れるので、同点の並びは変わりません。作り直した後に`ShowBoard`を呼ぶのは、いない人の行が次の加点まで画面に残るのを避けるためです。

## 置き方
1. このdevice、ボタン、HUDメッセージの仕掛けを置きます。
2. ScoreButtonとBoardDeviceに、それぞれ入れます。
3. RankLimitに、表示する人数を入れます。

## 「こうしたい」のとき
### 小さい順にしたい
```verse
# 断片: タイムのように小さいほど上にする
    IsFaster(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score < Right.Score
```
比較の向きを逆にして、SortByに渡す関数を差し替えます。

### 同点の並びを決めたい
```verse
# 断片: 同点は「倒された数が少ない人」を上にする。score_entry に Deaths:int を足す
    IsAhead(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score or (Left.Score = Right.Score and Left.Deaths < Right.Deaths)
```
第2の条件をorでつなぎます。条件を足さない場合、同点の人は元の順番のまま残ります（SortByは安定ソートです）。

### 同点は同じ順位にしたい
```verse
# 断片: 同点に同じ順位を付ける。自分より点が高い人数 + 1 が順位
    RankOf(Entry:score_entry, Entries:[]score_entry)<computes>:int =
        Higher := for (Other : Entries, Other.Score > Entry.Score):
            Other
        Higher.Length + 1
```
並びの番号ではなく、「自分より高い人の数」で順位を出します。

## 気をつけること
SortByは`/UnrealEngine.com/Temporary`のモジュールにあります。名前のとおり、場所が変わる可能性がある点は覚えておいてください。

同点のときの「元の順番」はmapに入った順、つまり最初の1点を取った順です。今の点に届いた順とは限りません。先に到達した人を上にしたい場合は、到達した時刻をscore_entryに持たせてください。

`LineText`に渡した`agent`がプレイヤー名で表示されるかは、UEFNで確認してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動き（表示の改行と名前の出方を含む）と、断片のコード。

## 関連
- [SortBy](../../verse-api/UnrealEngine/Temporary/SortBy.md)
- [先取点で勝ち](RoundScore.md)
