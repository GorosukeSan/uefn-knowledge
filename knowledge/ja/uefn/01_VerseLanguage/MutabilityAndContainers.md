# 値と参照・可変性・コンテナ（配列 / map / option / タプル）の規則

> 要約: struct・配列・map・タプルは値型で、代入・引数渡し・格納のたびにコピーされる。class は参照で共有される。更新できるかは「経路上のすべてが var か」で決まる。map は挿入順を保持し、キーにできる型が限られる。プレイヤー状態を struct と class のどちらで持つか決めるとき、コンテナを更新するときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- 関数に配列や map を渡して中で変更しても、呼び出し元には反映されない。
- 取り出した struct / map を書き換えても、元のコンテナは変わらない。
- 同じ class インスタンスを複数の場所に入れると、1か所の変更が全部に見える。

## 解決策

### 1. 値型と参照型（公式ドキュメント）
| 種類 | 代入・引数・格納 | 例 |
|---|---|---|
| struct・配列・map・タプル | コピー（以後独立） | `Y := X[0]` で取り出した map を後で `set X[0][K] = ...` しても Y は変わらない |
| class | 参照を共有 | `array{C, C}` の片方の var フィールドを変えると両方に見える |
- `set A[0] = 3` は内部的に新しい配列を作る。
- 共有したい状態（プレイヤーごとの進行など）は class、スナップショットとして渡したい値は struct にする。

共有したい状態の場合（class）と、スナップショットとして渡す場合（struct）:
```verse
using { /Verse.org/Simulation }

# スナップショットとして渡す値は struct（コピーされる）
score_snapshot<public> := struct:
    Points<public>:int = 0
    RoundIndex<public>:int = 0

# 共有したい状態は class（参照が共有される）
player_progress<public> := class:
    var Points<public>:int = 0

# 進行を管理する class。参加の処理から Register、得点の処理から AddPoints、ラウンド終了の処理から TakeSnapshot を呼ぶ
progress_manager<public> := class:
    var Progress:[player]player_progress = map{}

    # 状態は参加時に 1 か所で作る
    Register<public>(Player:player):void =
        if (set Progress[Player] = player_progress{}) {}

    # class なので、取り出した参照の var フィールドを set すると map の中の状態も変わる
    AddPoints<public>(Player:player, Amount:int):void =
        if (State := Progress[Player]):
            set State.Points += Amount

    # struct は値なので、返した後に元の状態が変わってもスナップショットは変わらない
    TakeSnapshot<public>(Player:player, RoundIndex:int):?score_snapshot =
        if (State := Progress[Player]):
            option{score_snapshot{Points := State.Points, RoundIndex := RoundIndex}}
        else:
            false
```
（型チェック済み・v44.00）

### 2. 更新できるかは「経路のすべて」で決まる（公式ドキュメント）
- class のフィールドの可変性はクラス定義の `var` で決まる。var 変数に入れても非 var フィールドは `set` できない。逆に非 var 変数でも var フィールドは変えられる。
- ネストした更新（`set A.B.C = 1`）は、経路上の変数・フィールドがすべて var でないとエラー。
- `var S:my_struct` のフィールドを `set S.X = ...` するには、struct に `<computes>` が必要（効果付きの struct はエラー）。var の struct は深く可変（ネストした struct・配列のフィールドも `set` できる）。
- タプルの要素は `set` できない。`set T = (70, T(1))` のように全体を置き換える。更新が多いならタプルではなく struct にする。
- `var` は型注釈が必須（`var X := 0` は不可）。ローカルでは初期値必須、class / interface の var フィールドは省略して生成時に与えられる。
- var の読み取りには `<reads>`、`set` には `<reads><writes>`（実質 `<transacts>`）が必要。`<computes>` の関数からは var を読めない。

### 3. `set` の評価順（公式ドキュメント）
- 複合代入（`set A[Inc()] += 1`）は左辺を1回だけ評価する。
- `set` は左辺（代入先・添字）を右辺より先に確定する。右辺のブロックの中で添字の変数を書き換えても、代入先は元の添字のまま。右辺の中で代入先や添字に関わる変数を触らない。

### 4. 配列（公式ドキュメント）
- `set A[I] = V` は範囲外で失敗するので失敗コンテキストが必要（`if (set A[I] = V) {}`）。追加は `set A += array{V}`。
- 失敗し得るメソッド（`[]` で呼ぶ）: `Find`、`RemoveFirstElement`、`Remove`、`ReplaceFirstElement`、`ReplaceElement`、`Insert`、`Slice`。失敗しないメソッド: `RemoveAllElements`、`ReplaceAllElements`、`ReplaceAll`、`Concatenate`。どれも新しい配列を返し、元は変わらない。
- `Slice[開始, 終了)` は終了を含まない。負数・範囲外・開始 > 終了で失敗、開始 = 終了は空配列。
- 末尾から取り出す `Last[]`（空なら失敗）と `Last[OffsetFromLast]`（`Length <= OffsetFromLast` か負で失敗）は v43.00 で追加された（v42 までは無かった）。`[1,2,3].Last[]` = 3、`Last[1]` = 2、空配列と `Last[3]` は失敗（確認済み（v43.00）。名前衝突の注意は [NameResolutionAndModules](NameResolutionAndModules.md)）。`Insert[]` と `Concatenate(Arrays:[][]t)`（モジュール関数）も v43 digest にある。
- 並べ替えは標準の `SortBy(Array, Less)`（安定ソート、`/UnrealEngine.com/Temporary`）。`Less` は `<computes><decides>` で「Left を先に置くなら成功」。シャッフルは `Shuffle(Input)<transacts>`（digest の宣言）。配列から 1 つ無作為に選ぶだけなら `Shuffle(A)[0]`（毎回全体を並べ替えて新しい配列を作る）ではなく `A[GetRandomInt(0, A.Length - 1)]`。map から 1 キー消す処理をループの中で `ConcatenateMaps` で書くと O(n²) になる（1 件削除は [FailableIdioms](FailableIdioms.md) の 4 の for で作り直す形を 1 回だけ）。
- 空の `array{}` / `map{}` は型注釈から要素型を決めるので、注釈が無いと型が決まらない。
- `generator(...)`（`FindCreativeObjectsWithTag` などが返す）には `Length` も添字も無い（3506。ビルドで確認（v43.00））。数えるときは for の中で数えるか、`for (X : G) do X` で配列にしてから使う。配列を `generator` として渡すこともできない。
- module 直下の定数に `array{ some_struct{...} }` は書けない（3512。ビルドで確認（v43.00））。構造体の配列は関数の中で組み立てて返す。その関数は for の節や失敗コンテキストの外で呼び、結果をローカルに受けてから使う。

### 5. map（公式ドキュメント）
- `set M[K] = V` は無いキーなら追加、あるキーなら位置を保ったまま更新。`set M[K] += V` はキーが無いと失敗。参照しただけではキーは追加されない。ネストした `set M[A][B] = 1` は途中のキーが無いと全体が失敗。
- v43.00 時点では削除の API は無い。`for (K -> V : M, K <> Target)` で新しい map を作る（→ [FailableIdioms](FailableIdioms.md) の 4）。
- 反復は挿入順。キーと値が同じでも順序が違う map は `=` で不一致。`ConcatenateMaps(A, B)` は B の値が優先。
- キーにできる型: comparable な型。通常の class / interface は不可（`<unique>` を付ければ同一性で可）。配列・map は string 以外キーにできない。struct（全フィールドが有効なキー型）・タプル・enum・option は可。
- map は共変なので `[dog]int` を `[animal]int` として扱えるが、上位型のキーで `set` はできない。プレイヤーを `agent` 型で持っていると `[player]` の map に書き込めない。キャストしてから書く。

配列と map を更新する書き方（4・5）:
```verse
using { /Verse.org/Simulation }

# 順番待ちの列と得点表を持つ class。別の機能の処理から各関数を呼ぶ
queue_board<public> := class:
    var Queue:[]int = array{}
    var Points:[int]int = map{}

    # 配列への追加は += array{...}
    Join<public>(ID:int):void =
        set Queue += array{ID}

    # 範囲外があり得る書き換えは if で受ける
    Replace<public>(Index:int, ID:int):void =
        if (set Queue[Index] = ID) {}

    # 配列のメソッドは新しい配列を返す。元の変数は set で置き換える
    Leave<public>(ID:int):void =
        if (Index := Queue.Find[ID], NewQueue := Queue.RemoveElement[Index]):
            set Queue = NewQueue

    # map: set M[K] = V は無ければ追加、あれば更新（set M[K] += V はキーが無いと失敗する）
    AddPoint<public>(ID:int):void =
        Current := Points[ID] or 0
        if (set Points[ID] = Current + 1) {}

    # 結果は戻り値で返す（引数で渡した配列を中で変えても呼び出し元には反映されない）
    TopThree<public>():[]int =
        Queue.Slice[0, 3] or Queue
```
（型チェック済み・v44.00）

### 6. weak_map（公式ドキュメント）
- `Length`・`for` での反復・`ConcatenateMaps` はすべてコンパイルエラー。単一キーの参照と更新だけ。全員分を回すデータは別に配列や map で持つ。
- モジュールスコープの `var weak_map` の扱いは → [WeakMapScopes](WeakMapScopes.md)、[PersistableTypeRules](PersistableTypeRules.md)。

### 7. option とタプル（公式ドキュメント）
- `option{F[]}` は失敗を空の option（`false`）に、`X?` は option を失敗し得る式に変換する。
- `option{1, 2}` はタプルの option、`option{1; 2}` は最後の値 2 の option。`{A, B}` のような波括弧もカンマならタプル、セミコロン・改行なら最後の値。
- 複数引数の関数にタプル1つを渡すと展開される。`[]t` を1つ取る関数は `Sum(1, 2, 3)` のように呼べる。
- `<allocates>` が必要になるのは、`<unique>` クラスや var フィールドを含む値（同一性を持つ値）を作るとき。同じ引数で2回作っても `=` で不一致になる。

### 8. 範囲 `..`（公式ドキュメント）
`1..5` は 5 を含む。`5..1` は0回。範囲は `for` などの反復の中でしか使えず、変数に入れる・引数で渡すとエラー。int だけ。

## アンチパターン
- 配列や map を引数で受け取って中で書き換え、呼び出し元に反映されると思い込む。
- struct の配列の要素を取り出して書き換え、配列が変わったと思い込む。
- `agent` 型の値をそのまま `[player]` の map のキーに `set` する。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [FailableIdioms](FailableIdioms.md)
- [WeakMapScopes](WeakMapScopes.md)
- [PersistableTypeRules](PersistableTypeRules.md)
