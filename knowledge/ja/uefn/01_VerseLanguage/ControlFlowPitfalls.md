# 制御構文の落とし穴（束縛のスコープ・case の網羅・for と loop）

> 要約: `and` / `or` / `not` の中で束縛した名前は外に出ない。if の条件で束縛した名前は else で使えない。`break` は loop 専用で、for に break / continue は無い。case は対象の型が限られ、closed / open enum で網羅の規則が変わる。if / for / case / loop を書くときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（Book of Verse）。7 はビルドで確認、8 は片側だけ確認

## 問題 / 背景
- `if ((X := A[0]) and (Y := A[1])):` の本体で X, Y が未定義エラーになる。
- for の途中で抜けたい、次の要素へ飛ばしたい、という他言語の書き方がそのまま使えない。
- enum に値を足したとき、case の網羅チェックの扱いが enum の種類で変わる。

## 解決策

### 1. 束縛のスコープ（公式ドキュメント）
- if の条件で束縛した名前は then 側でだけ使える（else で参照するとエラー）。
- `and` / `or` / `not` の中の `:=` は外に漏れない。複数の束縛を本体で使うなら `and` ではなくカンマで並べる。
```verse
# 断片
if (First := Items[0], Second := Items[1]):   # カンマなら両方使える
    Swap(First, Second)
```
- `not (E := Find[])` の E は then 側でも使えない（3506）。
- if の条件には失敗し得る式が最低1つ必要（`if (1 + 1):` や空の条件はエラー）。

### 2. `and` / `or` / `not` の評価（公式ドキュメント）
- `and` は左が失敗すると右を評価せず、`or` は左が成功すると右を評価しない。重い判定は右に置く。`and` は `or` より強く結合する。
- `not` は前置で優先度が高い。`not A = B` ではなく `not (A = B)` と書く。
- `not` の中の副作用は、中身が成功しても失敗しても残らない（→ [FailableRollback](FailableRollback.md)）。

### 3. case（公式ドキュメント）
- 使える型は int・logic・char・string・enum（と refinement 型）だけ。float・オブジェクト・タプルには使えない。
- closed enum（既定）は全値を書けば `_` 不要。全値を書いた後に `_` を足すと到達不能の警告。一部だけなら `_` を書くか `<decides>` の中で使う（該当なしで失敗）。どちらも無いと 3512。重複した case や `_` より後ろの case は 3616。
- `enum<open>` は全値を書いても `_` か `<decides>` が必須。
- 意図して到達不能な case を残すときは、その case に `@ignore_unreachable` を付ける。
- 列挙子が予約語や外側の名前と同じなら `(game_state:)Start` のように修飾して定義できる。
- enum はモジュール / クラスレベルの定義の右辺にしか書けない（関数内は 3502、式中は 3606）。

closed enum で全値を書く場合・`enum<open>` の場合・一部の値だけ扱う場合:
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
（型チェック済み・v44.00）

### 4. for と loop の役割分担（公式ドキュメント）
- `break` は `loop` の中だけ。for から途中で抜けることはできない。最初の1件だけ欲しいなら `return` する。
- `continue` は無い。for のヘッダにフィルタを書く。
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
（型チェック済み・v44.00）
- for のヘッダでは `var` を宣言できない。生成子を並べると直積（ネストループ）。生成子なしの `for (Opt?) {...}` は0回か1回。
- ネストした loop の break は最も内側だけを抜ける。loop の本体には break 以外の式が最低1つ必要。待機（`Sleep` / `Await` など）も `break` / `return` も無い loop はエラー（無限の即時ループ）。
- `for (Index -> Element : 配列)` で位置と要素、map ならキーと値を同時に取れる。

### 5. `return` は末尾位置だけ（公式ドキュメント）
`return` はスコープを抜ける最後の操作になる位置にしか置けない。if の中での早期 return は可能だが、式の途中には埋め込めない。branch（3556。→ [ConcurrencyRules](ConcurrencyRules.md) の 5）・defer（→ [DeferCleanup](DeferCleanup.md)）・class の block（→ [ClassInitialization](ClassInitialization.md) の 3）の中では書けない。spawn の本体に書けるかは未検証。

### 6. セミコロンとカンマ（公式ドキュメント）
`(1; 2)` は順に評価して最後の値、`(1, 2)` はタプル。関数の引数で `F(Log(); 42)` と書くと Log の後に `F(42)` になる。for のヘッダや `array{}` でカンマとセミコロンを混ぜるとエラー。

### 7. `<decides>` 関数の本体では `return` を使えない／`loop` の本体に失敗しうる式を直接書かない（ビルドで確認）
- `<decides>` 関数の中に `return` を書くとビルドエラーになる。値は最後の式として返し、条件を満たさないときは失敗式をそのまま置いて関数ごと失敗させる。
- `loop` の本体に失敗しうる式（`<` などの比較）を直接書くとビルドエラーになる。`if (…):` で包む。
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
（型チェック済み・v44.00）

### 8. 「止まる」要因を機械的に洗い出す（片側だけ確認。スクリプトで走査した結果。実際の原因は走査に出たものではなかった）
Verse 全体が止まる症状の切り分けで、次の 6 点をスクリプトで列挙してから人が読むと、候補が少数に絞れる。
1. `loop` の中に `Sleep` / `Await` も `break` / `return` も無いもの（無限の即時ループになる形、または片方の枝にしか待機が無い形）。
2. 抜け道（break）だけで回る `loop`。
3. 待機が `if` の片方の枝にしか無い `loop`。
4. 関数の自己再帰。
5. `scene_event` を「受けて送る」関係の循環。
6. `Subscribe` の即時呼び出し（購読した瞬間にコールバックが走る形）。
- 結果として「必ず止まらなくなる」箇所は 0 件で、弱い所（上限の無い flush 型の `loop` など）だけが見つかった。将来のリスクとしてレビューで拾える。

## アンチパターン
- 束縛を `and` でつないで本体で使おうとする。
- for の中で break / continue を探す。
- open enum の case に `_` を書かずに、全値を列挙したから大丈夫と考える。

## 関連
- [FailableRollback.md](FailableRollback.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
