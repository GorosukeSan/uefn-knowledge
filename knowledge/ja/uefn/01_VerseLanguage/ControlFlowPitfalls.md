# 制御構文の落とし穴（束縛のスコープ・case の網羅・for と loop）

> 要約: ifの中で作った名前が使えない、forから途中で抜けられない、caseの`_`が要る・要らないで迷う、というときに読む制御構文の決まりです。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（Book of Verse）。7 はビルドで確認、8 は片側だけ確認

## つまずきやすいところ

`if ((X := A[0]) and (Y := A[1])):`と書くと、本体でXやYが未定義エラーになります。ほかの言語のように、forの途中で抜けたり次の要素へ飛ばしたりする書き方も、そのままは使えません。enumに値を足したときのcaseの扱いは、enumの種類で変わります。

## 決まりごと

### 1. 束縛のスコープ

```verse
# 断片
if (First := Items[0], Second := Items[1]):   # カンマなら両方使える
    Swap(First, Second)
```

複数の束縛を本体で使いたい場合は、このようにカンマで並べます。`and` / `or` / `not`の中の`:=`は外に漏れないので、`and`でつなぐと本体で使えません。

また、ifの条件で束縛した名前が使えるのはthen側だけで、elseで参照するとエラーになります。`not (E := Find[])`のEは、then側でも使えません（3506）。ifの条件には、失敗する可能性がある式が最低1つ必要です。`if (1 + 1):`や空の条件はエラーになります。

### 2. `and` / `or` / `not`の評価

`and`は左が失敗すると右を評価せず、`or`は左が成功すると右を評価しません。そのため、重い判定は右に置きましょう。`and`は`or`より強く結合します。

`not`は、単項の`-`と違って比較より弱く結合します（`and` / `or`よりは強いです）。`not A = B`は`not (A = B)`で、`not A = B and C = D`は`(not (A = B)) and (C = D)`になります。読み違いを防ぐために、`not (A = B)`と括弧を付けて書くのがオススメです。

ちなみに、`not`の中の副作用は、中身が成功しても失敗しても残りません（[FailableRollback](FailableRollback.md)）。

### 3. case

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 既定の enum は closed。後から値を足さない種類に使う
game_phase<public> := enum:
    Waiting
    Playing
    Finished

# 後から値を足すかもしれない種類は enum<open>
drop_kind<public> := enum<open>:
    Coin
    Gem

# 種類ごとの表示と値を返す class。HUD を更新する処理から Show を呼ぶ
phase_presenter<public> := class:
    # closed enum で全値を書く場合: _ は要らない
    PhaseLabel<public>(Phase:game_phase):string =
        case (Phase):
            game_phase.Waiting => "待機中"
            game_phase.Playing => "プレイ中"
            game_phase.Finished => "終了"

    # enum<open> の場合: 全値を書いても _ が要る
    DropValue<public>(Kind:drop_kind):int =
        case (Kind):
            drop_kind.Coin => 1
            drop_kind.Gem => 10
            _ => 0

    # 一部の値だけ扱う場合: <decides> の中なら、該当が無いと関数ごと失敗する
    PlayingBonus<public>(Phase:game_phase)<decides><transacts>:int =
        case (Phase):
            game_phase.Playing => 2

    # 呼んだ側: 失敗する関数には or で既定値を付ける
    Show<public>(Phase:game_phase, Kind:drop_kind):void =
        Bonus := PlayingBonus[Phase] or 1
        Print("{PhaseLabel(Phase)}: {DropValue(Kind) * Bonus}")
```

caseが使えるのはint・logic・char・string・enum（とrefinement型）だけで、floatやオブジェクト、タプルには使えません。

closed enum（既定）は、全部の値を書けば`_`は要りません。逆に全部書いた後に`_`を足すと、到達不能の警告が出ます。一部だけ扱う場合は`_`を書くか、`<decides>`の中で使います（該当が無ければ失敗します）。どちらも無いと3512です。重複したcaseや、`_`より後ろのcaseは3616になります。

`enum<open>`は、全部の値を書いても`_`か`<decides>`が必須です。意図してたどり着かないcaseを残すときは、そのcaseに`@ignore_unreachable`を付けてください。

列挙子が予約語や外側の名前と同じ場合は、`(game_state:)Start`のように修飾して定義できます。enumはモジュールやクラス直下の定義の右辺にしか書けません。関数の中だと3502、式の中だと3606になります。

### 4. forとloopの役割分担

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# スコアで報酬を配る class。ラウンドを終える処理から EndRound を呼ぶ
round_rewarder<public> := class:
    var Scores:[player]int = map{}

    # 条件を満たす要素だけ処理する場合: continue の代わりに条件節でフィルターする
    RewardTopPlayers<public>(Players:[]player):void =
        for (P : Players, P.IsActive[], Score := Scores[P], Score > 100):
            Reward(P)   # 失敗した要素は本体を実行せず結果にも入らない。副作用は本体に置く

    # 条件を満たす要素の配列が欲しい場合: for は配列を返す式
    CollectHighScores<public>(Players:[]player):[]int =
        for (P : Players, Score := Scores[P], Score > 100):
            Score

    # 最初の 1 件で抜けたい場合: for に break は無いので return する
    FindFirstWinner<public>(Players:[]player):?player =
        for (P : Players, Score := Scores[P], Score >= 1000):
            return option{P}
        false

    Reward<public>(P:player):void =
        Print("報酬を渡す")

    # 呼んだ側: 戻り値の配列と option をそれぞれ使う
    EndRound<public>(Players:[]player):void =
        RewardTopPlayers(Players)
        High := CollectHighScores(Players)
        Print("100 点を超えた人数: {High.Length}")
        MaybeWinner := FindFirstWinner(Players)   # <transacts> の無い関数は if の条件の外で呼ぶ
        if (Winner := MaybeWinner?):
            Reward(Winner)
```

`break`が使えるのは`loop`の中だけで、forから途中で抜けることはできません。最初の1件だけ欲しい場合は`return`するか、firstを使ってください（[FailableIdioms](FailableIdioms.md)の5）。`continue`も無いので、条件はforのヘッダにフィルタとして書きます。

forのヘッダでは`var`を宣言できません。生成子を並べると直積（ネストしたループ）になり、生成子の無い`for (Opt?) {...}`は0回か1回だけ回ります。`for (Index -> Element : 配列)`のように書けば、位置と要素を同時に取れます（mapならキーと値です）。

ネストしたloopのbreakは、いちばん内側だけを抜けます。loopの本体にはbreak以外の式が最低1つ必要です。`Sleep`や`Await`などの待機も`break` / `return`も無いloopは、無限の即時ループになるのでエラーです。

### 5. `return`は末尾位置だけ

`return`は、スコープを抜ける最後の操作になる位置にしか置けません。ifの中で早めにreturnすることはできますが、式の途中には埋め込めません。

branch（3556。[ConcurrencyRules](ConcurrencyRules.md)の5）、defer（[DeferCleanup](DeferCleanup.md)）、classのblock（[ClassInitialization](ClassInitialization.md)の3）の中にも書けません。spawnの本体に書けるかは、まだ確認していません。

### 6. セミコロンとカンマ

`(1; 2)`は順に評価して最後の値になり、`(1, 2)`はタプルです。引数で`F(Log(); 42)`と書くと、Logを実行した後に`F(42)`になります。forのヘッダや`array{}`で、カンマとセミコロンを混ぜるとエラーです。

### 7. `<decides>`関数の本体では`return`を使えない／`loop`の本体に失敗しうる式を直接書かない

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 開始条件を待つ class。ラウンドを始める処理（suspends の文脈）から WaitUntilReady を呼ぶ
start_gate<public> := class:
    var Entries:[]int = array{}

    # <decides> の関数では return を書かない
    HasAny<public>()<decides><transacts>:void =
        Entries.Length > 0    # 失敗すれば関数が失敗する

    # 条件が満たされるまで繰り返す場合: loop と break。待機（Sleep）を必ず入れる
    WaitUntilReady<public>()<suspends>:void =
        loop:
            if (HasAny[]):    # 失敗しうる式は loop の本体に直接書かず if で包む
                break
            Sleep(0.5)
        Print("開始できる")
```

`<decides>`の関数に`return`を書くと、ビルドエラーになります。HasAnyのように、値は最後の式として返し、条件を満たさないときは失敗式をそのまま置いて関数ごと失敗させます。

また、`loop`の本体に`<`などの比較のような失敗する可能性がある式を直接書いても、ビルドエラーになります。`if (…):`で包んであげましょう。

### 8. 「止まる」要因を機械的に洗い出す

Verse全体が止まってしまうときは、次の6つをスクリプトで一覧にしてから読むと、候補を絞れます。

1. `loop`の中に`Sleep` / `Await`も`break` / `return`も無いもの（無限の即時ループになる形や、片方の枝にしか待機が無い形）。
2. break（抜け道）だけで回っている`loop`。
3. 待機が`if`の片方の枝にしか無い`loop`。
4. 関数が自分自身を呼ぶ再帰。
5. `scene_event`を「受けて送る」関係が輪になっているもの。
6. `Subscribe`した瞬間にコールバックが走る形。

実際に走査したときは「必ず止まる」箇所は0件で、上限の無いflush型の`loop`のような弱い所が見つかりました。実際の原因は走査に出たものではありませんでしたが、将来のリスクをレビューで拾うのには使えます。

## やってしまいがちな書き方

束縛を`and`でつないで本体で使おうとする、forの中でbreakやcontinueを探す、open enumのcaseに「全部並べたから大丈夫」と`_`を書かない。この3つは先ほどの決まりに引っかかります。

## 確認したこと
- 公式ドキュメント（Book of Verse）で確認: 節1から節6。
- ビルドで確認: 節7。
- 片側だけ確認: 節8。スクリプトで走査した結果で、実際の原因は走査に出たものではありませんでした。
- 未検証: 節5の、spawnの本体に`return`を書けるかどうか。

## 関連
- [FailableRollback.md](FailableRollback.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
