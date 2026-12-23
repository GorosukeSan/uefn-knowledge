# 値と参照・可変性・コンテナ（配列 / map / option / タプル）の規則

> 要約: 関数に渡した配列を書き換えたのに反映されない、取り出したstructを変えても元が変わらない。そんなときのページです。structや配列、map、タプルはコピー、classは参照の共有です。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## よくある勘違い
配列やmapを関数に渡して中で変更しても、呼び出し元には反映されません。取り出したstructやmapを書き換えても、元のコンテナは変わりません。逆に、同じclassのインスタンスを複数の場所に入れると、1か所の変更が全部に見えます。

### 1. 値型と参照型
| 種類 | 代入・引数・格納 | 例 |
|---|---|---|
| struct・配列・map・タプル | コピー（以後独立） | `Y := X[0]`で取り出したmapは、後で`set X[0][K] = ...`しても変わらない |
| class | 参照を共有 | `array{C, C}`の片方のvarフィールドを変えると両方に見える |

`set A[0] = 3`は、内部では新しい配列を作っています。プレイヤーごとの進行のような共有したい状態はclass、スナップショットとして渡したい値はstructにしましょう。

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

### 2. 更新できるかは「経路のすべて」で決まる
classのフィールドを変えられるかは、クラス定義の`var`で決まります。var変数に入れても、varでないフィールドは`set`できません。逆に、varでない変数でもvarフィールドは変えられます。

`set A.B.C = 1`のような入れ子の更新は、途中の変数やフィールドが全部varでないとエラーになります。

`var S:my_struct`のフィールドを`set S.X = ...`するには、structに`<computes>`が必要です（効果付きのstructはエラーになります）。varのstructは深いところまで可変なので、入れ子のstructや配列のフィールドも`set`できます。

タプルの要素は`set`できないので、`set T = (70, T(1))`のように丸ごと置き換えます。よく更新するなら、タプルよりstructがオススメです。

`var`は型注釈が必須で、`var X := 0`は書けません。ローカルでは初期値も必要です。classやinterfaceのvarフィールドは、省略して生成するときに値を渡せます。

varを読むには`<reads>`、`set`するには`<reads><writes>`（実質`<transacts>`）が必要です。`<computes>`の関数からはvarを読めません。

### 3. `set`の評価順
`set A[Inc()] += 1`のような複合代入は、左辺を1回だけ評価します。

`set`は、代入先や添字を右辺より先に確定します。右辺のブロックの中で添字の変数を書き換えても、代入先は元の添字のままです。右辺の中で、代入先や添字に関わる変数は触らないようにしてください。

### 4. 配列
`set A[I] = V`は範囲外だと失敗するので、`if (set A[I] = V) {}`のように失敗コンテキストが必要です。追加は`set A += array{V}`です。

`Find`、`RemoveFirstElement`、`Remove`、`ReplaceFirstElement`、`ReplaceElement`、`Insert`、`Slice`は失敗する可能性があるので`[]`で呼びます。`RemoveAllElements`、`ReplaceAllElements`、`ReplaceAll`、`Concatenate`は失敗しません。どれも新しい配列を返して、元の配列は変わりません。

`Slice[開始, 終了)`は終了を含みません。負の数や範囲外、開始が終了より大きい場合は失敗し、開始と終了が同じなら空の配列です。

末尾から取り出すには、`Last[]`（空なら失敗）と`Last[OffsetFromLast]`が使えます。後者は、`Length <= OffsetFromLast`か負の値だと失敗します。`[1,2,3].Last[]`は3、`Last[1]`は2で、空の配列と`Last[3]`は失敗します（名前の衝突には注意してください。→ [NameResolutionAndModules](NameResolutionAndModules.md)）。これはv43.00で追加されたもので（v42まではありませんでした）、`Insert[]`とモジュール関数の`Concatenate(Arrays:[][]t)`もv43のdigestにあります。

並べ替えは標準の`SortBy(Array, Less)`です（安定ソート、`/UnrealEngine.com/Temporary`）。`Less`は`<computes><decides>`で、「Leftを先に置くなら成功」にします。シャッフルは`Shuffle(Input)<transacts>`です。

配列から1つ無作為に選ぶだけなら、毎回全体を並べ替える`Shuffle(A)[0]`ではなく、`A[GetRandomInt(0, A.Length - 1)]`を使いましょう。また、mapから1キー消す処理をループの中で`ConcatenateMaps`で書くとO(n²)になります。1件の削除は、[FailableIdioms](FailableIdioms.md)の4のforで作り直す形を1回だけにします。

空の`array{}`や`map{}`は型注釈から要素の型を決めるので、注釈が無いと型が決まりません。

`FindCreativeObjectsWithTag`などが返す`generator(...)`には、`Length`も添字もありません（3506）。数えるときはforの中で数えるか、`for (X : G) do X`で配列にしてから使います。配列を`generator`として渡すこともできません。

モジュール直下の定数に`array{ some_struct{...} }`は書けません（3512）。structの配列は関数の中で組み立てて返してあげます。その関数はforの節や失敗コンテキストの外で呼んで、結果をローカルに受けてから使ってください。

### 5. map
`set M[K] = V`は、無いキーなら追加、あるキーなら位置を変えずに更新します。`set M[K] += V`はキーが無いと失敗します。参照しただけではキーは追加されません。`set M[A][B] = 1`のような入れ子は、途中のキーが無いと全体が失敗します。

v43.00の時点では、削除のAPIはありません。`for (K -> V : M, K <> Target)`で新しいmapを作りましょう（→ [FailableIdioms](FailableIdioms.md)の4）。

繰り返しは挿入した順です。キーと値が同じでも、順番が違うmapは`=`で一致しません。`ConcatenateMaps(A, B)`は、Bの値が優先されます。

キーにできるのはcomparableな型です。普通のclassやinterfaceはキーにできませんが、`<unique>`を付ければ同一性で使えます。配列とmapは、string以外キーにできません。struct（全フィールドが使えるキー型）、タプル、enum、optionは指定できます。

mapは共変なので`[dog]int`を`[animal]int`として扱えますが、上位の型のキーで`set`はできません。プレイヤーを`agent`型で持っていると`[player]`のmapに書き込めないので、キャストしてから書いてあげます。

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

### 6. weak_map
`Length`、`for`での繰り返し、`ConcatenateMaps`はどれもコンパイルエラーです。できるのは1つのキーの参照と更新だけです。全員分を回したいデータは、別に配列やmapで持ちましょう。モジュールスコープの`var weak_map`は、[WeakMapScopes](WeakMapScopes.md)と[PersistableTypeRules](PersistableTypeRules.md)を見てください。

### 7. optionとタプル
`option{F[]}`は失敗を空のoption（`false`）にして、`X?`はoptionを失敗する可能性がある式に変えます。

`option{1, 2}`はタプルのoptionで、`option{1; 2}`は最後の値2のoptionです。`{A, B}`のような波かっこも、カンマならタプル、セミコロンや改行なら最後の値になります。

引数が複数ある関数にタプルを1つ渡すと、展開されます。`[]t`を1つ取る関数は`Sum(1, 2, 3)`のように呼べます。

`<allocates>`が必要になるのは、`<unique>`なクラスやvarフィールドを含む値（同一性を持つ値）を作るときです。同じ引数で2回作っても`=`で一致しません。

### 8. 範囲`..`
`1..5`は5を含み、`5..1`は0回です。範囲はintだけで、`for`のような繰り返しの中でしか使えません。変数に入れたり引数で渡したりするとエラーになります。

## やりがちな失敗
配列やmapを引数で受け取って中で書き換えて、呼び出し元にも反映されると思ってしまう。structの配列の要素を取り出して書き換えて、配列が変わったと思ってしまう。`agent`型の値をそのまま`[player]`のmapのキーにして`set`してしまう。どれもよくある形です。

## 確認したこと
- 公式ドキュメント: このページ全体の規則。
- 確認済み（v43.00）: `Last[]`と`Last[1]`の値、空の配列と`Last[3]`が失敗すること。
- ビルドで確認（v43.00）: `generator(...)`に`Length`が無いこと（3506）と、モジュール直下の`array{ some_struct{...} }`が3512になること。
- digestの宣言: `SortBy`、`Shuffle`、`Insert[]`、`Concatenate(Arrays:[][]t)`。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [FailableIdioms](FailableIdioms.md)
- [WeakMapScopes](WeakMapScopes.md)
- [PersistableTypeRules](PersistableTypeRules.md)
