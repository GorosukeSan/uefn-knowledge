# 失敗式の小さなイディオム（logic 化・既定値・map 操作・変化検知）

> 要約: 失敗する可能性がある式の結果をlogicにしたい、失敗したら既定値にしたい、mapから1件だけ消したい、値が変わったときだけ通知したい。そんなときの書き方をまとめています。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

Verseでは、整数の除算や剰余、丸め（`Quotient[]`、`Mod[]`、`Floor[]`、`Round[]`）、mapの参照や代入が失敗式です。そのままでは値として使えないので、よく使う受け方を順番に見ていきましょう。

また、v43.00の時点では、mapから1件だけ削除するAPIはありません。

### 1. 失敗式をlogicにするときは`logic{}`
```verse
# 断片
Moved := logic{Character.TeleportTo[Pos, Rot]}
Unchanged := logic{Previous = Current}
if (not Unchanged?):
    Notify()
```

`if (式) then true else false`とは書きません。logicの判定は`X?`か`not X?`で、`X = false`とも書きません。等しくないことは`X <> Y`です。

### 2. 失敗式に既定値を付けるのは`or`
```verse
# 断片
Minutes := Floor[Seconds / 60.0] or 0
Rest := Mod[Total, 60] or 0
Dep := Entity.GetComponent[dep_component] or Err("missing")
```

小数1桁で表示したい場合は、`Tenths := Round[Seconds * 10.0] or 0`としてから、`"{Quotient[Tenths, 10] or 0}.{Mod[Tenths, 10] or 0}"`のように組み立てます。

#### 失敗したら既定値にする場合
NaNなどで計算に失敗しても、表示が崩れない値で埋めれば十分、という場面があります。そんなときは`or`で既定値を付けてあげるのがオススメです。

```verse
using { /Verse.org/Simulation }

# 残り時間の表示文字列を作る class。UI を更新する処理から呼ぶ
time_text_builder<public> := class:
    # 失敗しうる計算（Floor / Mod / Round / Quotient）に or で既定値を付ける。if は要らない
    BuildText<public>(Seconds:float):string =
        Minutes := Floor[Seconds / 60.0] or 0
        Rest := Mod[Floor[Seconds] or 0, 60] or 0
        Tenths := Round[Seconds * 10.0] or 0
        "{Minutes}:{Rest} ({Quotient[Tenths, 10] or 0}.{Mod[Tenths, 10] or 0}s)"

    # 呼んだ側: 戻り値の文字列をそのまま表示に使う
    ShowRemaining<public>(Seconds:float):void =
        Print(BuildText(Seconds))
```
（型チェック済み・v44.00）

### 3. intからfloatは`1.0 * I`
ループで足していくような変換は要りません。

### 4. mapの書き込みと1件削除
```verse
using { /Verse.org/Simulation }

# map から 1 件消す汎用関数（module 直下に置く）。消したいキー以外を詰め直した新しい map を返す
RemoveKey<public>(M:[k]v, Key:k where k:subtype(comparable), v:type):[k]v =
    var Kept:[k]v = map{}
    for (K -> V : M, K <> Key):
        if (set Kept[K] = V) {}  # map への書き込みは失敗しうる式なので if で受ける
    Kept

# プレイヤーごとの購読を持つ class。参加の処理から Track、退出の処理から Untrack を呼ぶ
per_player_subscriptions<public> := class:
    var Subscriptions:[agent]cancelable = map{}

    Track<public>(Agent:agent, Subscription:cancelable):void =
        if (set Subscriptions[Agent] = Subscription) {}

    Untrack<public>(Agent:agent):void =
        if (Subscription := Subscriptions[Agent]):
            Subscription.Cancel()
        # 戻り値の新しい map で置き換える
        set Subscriptions = RemoveKey(Subscriptions, Agent)
```
（型チェック済み・v44.00）

消したいキー以外を詰め直して、新しいmapに置き換えています。プレイヤーごとのcancelableは`[agent]cancelable`で持っておき、退出時にCancelしてから、この形で削除します。

#### mapへの書き込みが効かないとき・logicのmapを読むとき
`if (set M[K] = V) {}`は書き込み、`if (M[K] = V) {}`は比較です。`set`を書き忘れると値を比べるだけになり、何も書き込まれません。

値がlogicのmapは、`M[K]?`まで書いてください。`if (M[K])`はキーがあるかどうかを見ているだけなので、値が`false`でも成功してしまいます。

```verse
# 断片
var Done:[agent]logic = map{}
if (Done[Agent]?):      # 値が true のときだけ
    Reward(Agent)
```

### 5. forの失敗フィルター
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 子エンティティと兄弟 component を調べる component。エンティティに付けて置く
child_scanner_component<public> := class<final_super>(component):

    # シーンに入ったときにエンジンが呼ぶ
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Meshes := FindMeshChildren()
        Print("mesh を持つ子: {Meshes.Length}")
        if (FirstMesh := FindFirstMeshChild[]):
            Print("最初の 1 つが見つかった")
        DisableAll()

    # 条件を満たす要素を全部集める場合: for は配列を返す式。
    # 条件節の GetComponent が失敗した子は飛ばされるだけ
    FindMeshChildren<public>():[]entity =
        for (Child : Entity.GetEntities(), Child.GetComponent[mesh_component]):
            Child

    # 最初の 1 つだけ欲しい場合: first はブロック形で書く。1 件も無ければ first ごと失敗する
    FindFirstMeshChild<public>()<decides><transacts>:entity =
        first (Child : Entity.GetEntities(), Child.GetComponent[mesh_component]):
            Child

    # 条件節はフィルターだけ。Disable（副作用）は本体で呼ぶ
    DisableAll<public>():void =
        for (C : Entity.GetComponents(), Target := enableable[C]):
            Target.Disable()
```
（型チェック済み・v44.00）

条件に失敗した要素は飛ばされます。forのヘッダは、1回分ごとが失敗コンテキストになっているためです。

最初の1つだけ欲しいときは`first`を使います。ただし、書けるのはブロック形（`first (C : Candidates):`の次の行に`C`）だけです。1行で`first (C : Candidates): C`と書くと、関数定義として読まれて3514になります。戻り値は`?int`のようなoptionではなく、要素の型そのものです。1件も成功しないと`first`自体が失敗するので、失敗コンテキストか`option{}`の中で使ってください。

もう1つ注意したいのが、フィルターで失敗した要素は黙って消えることです。そのため、要らない情報を読む失敗式はフィルターに置かないでください。

例えばボットの一覧を`for (Bot : Bots, T := Bot.Avatar.GetTransform[])`で作った場合です。この`GetTransform[]`は標準APIではなく、中で操縦側から向きを読む自作の`<decides>`関数でした。向きを持たないボットで失敗して、そのボットが一覧から消えるので、AIは「ボットはいない」と判断してしまいます。

位置だけ（`GetPosition[]`）を読む形に直すと動きました。フィルターには本当に必要な情報だけを置いて、件数が思ったより少ないときはログを出しましょう。

```verse
# NG: 向きの無い要素は GetTransform が失敗し、要素ごと消える
Snapshot := for (Bot : Bots, T := Bot.Avatar.GetTransform[]):
    T.Translation
# OK: 位置だけ読む
Snapshot := for (Bot : Bots, P := Bot.Avatar.GetPosition[]):
    P
```

### 6. 変わったときだけ通知する
```verse
# 断片（CanGrab は別に定義する <decides> 関数）
grab_watcher := class:                       # module 直下に var は置けないので class に持たせる
    StateChangedEvent<public>:event(logic) = event(logic){}
    var LastState:?logic = false             # 最初は必ず送る
    Check():void =
        Now := logic{CanGrab[]}
        if (not (LastState? = Now)):         # 未送信（空）か、前回と違うとき
            set LastState = option{Now}
            StateChangedEvent.Signal(Now)    # Signal は if 条件の外（then 側）で呼ぶ
```

前回の値を覚えておいて、違うときだけSignalしています。`?agent`どうしが同じかどうかは、`logic{A? = B? or (not A?, not B?)}`で調べます。状態をリセットしたいときは、`LastState`をfalseに戻すと、もう一度送られます。

### 7. 失敗式をつなげてデータを読む
JSONなどは、`Parse[S]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]`を1つのifの条件につなげます。どこかで失敗すればelseに流れるので、エラー処理が1か所で済みます。数値がintで入っている場合に備えて、`AsFloat[] or 1.0 * AsInt[]`のように書いておくと安心です。

### 8. 汎用の検索の拡張関数
```verse
# 断片（has_id は ID:string を持つ interface）
(Items:[]t where t:subtype(has_id)).FindByID<public>(ID:string)<decides><transacts>:t =
    Found := for (Item : Items, Item.ID = ID):
        Item
    Found[0]
```

代入の右辺に置くforは、`{ }`の形かブロック形で書いてください。これを1つ用意しておけば、システムごとに同じ検索の関数を複製しなくて済みます。

### 9. 公式ドキュメントによる補足
失敗は例外ではなく、「値が出ない」ことです。範囲をチェックしてからアクセスするのではなく、`if (Item := Items[I])`のようにアクセス自体を条件にします。

失敗する可能性がある式は、ifの条件、forのヘッダ、`<decides>`関数の本体といった失敗コンテキストにしか書けません。`<decides>`の無い関数で`X := Find[Name]`とそのまま書くと3512になります。`or`で既定値を付ければ、ifは要りません。

`A? or B? or Default`は左から試して、最初に成功した値を返します。キャストがダメだったときの代わり（`type_a[X] or type_b[X]`）にも使えます。左右の型に関係がないと結果が`any`になるので気を付けてください（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)の6）。

`MaybeObj?.Field`や`MaybeObj?.Method()`は、空なら式全体が失敗して、メソッドも呼ばれません。`A?.B?.C`とつなげることもできます。optionのタプルは、`Pair?(0)`で取り出しと要素のアクセスを一度にできます。

`<decides>`と`?t`の戻り値を組み合わせると、「処理の失敗」「該当なしで成功（空のoption）」「値ありで成功」の3通りを表せます。

`logic{}`の中身が、失敗する可能性のない式（`logic{0}`など）や空だと、コンパイルエラーになります。成否を返したいなら、logicよりも`<decides>`で失敗させる方がVerseらしい書き方とされています。

floatからintの`Floor`や`Round`はNaNやInfで失敗するので、`[]`で呼びます。`Round`は偶数丸めです（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)）。

v43.00の時点ではmapから1件削除するAPIが無いので、4のようにforで作り直すのが公式の書き方です。

## やりがちな失敗
失敗式の結果を使うために毎回`if ... else`を書いているなら、`or`で足ります。削除したいからと、mapをoptionの配列で持つような形にすると、構造が無理なものになってしまいます。

## 確認したこと
- 公式ドキュメント: このページ全体の書き方と、9の内容。
- ビルドで確認（v43.00）: `first`はブロック形でしか書けず、1行形は3514になること。
- 確認済み（v43.10）: forのフィルターで失敗した要素が一覧から消えること（5のボットの例）。

## 関連
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [FailableRollback](FailableRollback.md)
