# 失敗式の小さなイディオム（logic 化・既定値・map 操作・変化検知）

> 要約: 失敗しうる式を logic にする、失敗時の既定値を付ける、map から1件削除する、前回値と比べて変化時だけ通知する、といった日常的な書き方の定型。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- Verse の整数除算・剰余・丸め（`Quotient[]`, `Mod[]`, `Floor[]`, `Round[]`）や map 参照・代入は失敗式で、そのままでは値として使えない。
- map から1件削除する API が無い（v43.00 時点）。
- option 同士の比較や、変化時だけ処理する書き方が冗長になりがち。

## 解決策

### 1. 失敗式 → logic は `logic{}`
```verse
# 断片
Moved := logic{Character.TeleportTo[Pos, Rot]}
Unchanged := logic{Previous = Current}
if (not Unchanged?): Notify()
```
`if (式) then true else false` とは書かない。logic の判定は `X?` / `not X?`（`X = false` とは書かない）。不等は `X <> Y`。

### 2. 失敗式に既定値を付けるのは `or`
```verse
# 断片
Minutes := Floor[Seconds / 60.0] or 0
Rest := Mod[Total, 60] or 0
Dep := Entity.GetComponent[dep_component] or Err("missing")
```
小数1桁表示: `Tenths := Round[Seconds * 10.0] or 0` → `"{Quotient[Tenths, 10] or 0}.{Mod[Tenths, 10] or 0}"`。

#### 失敗したら既定値にする場合
計算の失敗（NaN など）を表示が崩れない値で埋めれば足りるときは、`or` で既定値を付ける。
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

### 3. int → float は `1.0 * I`
ループで加算するような変換は不要。

### 4. map の書き込みと1件削除
```verse
using { /Verse.org/Simulation }

# map から 1 件消す汎用関数（module 直下に置く）。消したいキー以外を詰め直した新しい map を返す
RemoveKey<public>(M:[k]v, Key:k where k:subtype(comparable), v:type):[k]v =
    var Kept:[k]v = map{}
    for (K -> V : M, K <> Key):
        if (set Kept[K] = V) {}   # map への書き込みは失敗しうる式なので if で受ける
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

プレイヤーごとの cancelable を `[agent]cancelable` で持ち、退出時に Cancel してから上記で削除する。

### 5. for の失敗フィルター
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
条件が失敗した要素はスキップされる（公式ドキュメント: for のヘッダは1回分ごとの失敗コンテキスト）。最初の1つだけ欲しいときは `first` を使う。`first` は UEFN で使えるが、**書けるのはブロック形（`first (C : Candidates):` の次の行に `C`）だけ**。1行形 `first (C : Candidates): C` は関数定義として読まれて 3514 になる（ビルドで確認（v43.00））。戻り値は要素の型そのもの（`?int` ではない）。1件も成功しないと `first` 自身が失敗するので、失敗コンテキストか `option{}` の中で使う。

- **フィルタで失敗した要素は黙って消える**ので、要らない情報を読む失敗式をフィルタに置かない（確認済み（v43.10））。ボットの一覧を `for (Bot : Bots, T := Bot.Avatar.GetTransform[])` で作っていたところ、自作の `GetTransform[]`（中で操縦側から向きを読む `<decides>` 関数。標準 API ではない）が、向きを持たないボットで失敗 → そのボットが一覧から消え、AI が「ボットはいない」と判断していた。位置だけ（`GetPosition[]`）を読む形に直すと動いた。フィルタには本当に必要な情報だけを置き、件数が想定より少ないときにログを出す。
```verse
# NG: 向きの無い要素は GetTransform が失敗し、要素ごと消える
Snapshot := for (Bot : Bots, T := Bot.Avatar.GetTransform[]) { T.Translation }
# OK: 位置だけ読む
Snapshot := for (Bot : Bots, P := Bot.Avatar.GetPosition[]) { P }
```

### 6. 変わったときだけ通知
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
`?agent` 同士の等価判定: `logic{A? = B? or (not A?, not B?)}`。状態をリセットしたいときは `LastState` を false に戻して再送させる。

### 7. 失敗式のチェーンでデータを読む
JSON などは `Parse[S]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]` を1つの if 条件につなぎ、どこかで失敗すれば else。数値が int で入っている場合に備え `AsFloat[] or 1.0 * AsInt[]` のように書く。

### 8. 汎用の検索拡張
```verse
# 断片（has_id は ID:string を持つ interface）
(Items:[]t where t:subtype(has_id)).FindByID<public>(ID:string)<decides><transacts>:t =
    Found := for (Item : Items, Item.ID = ID) { Item }
    Found[0]
```
代入の右辺に置く for は `{ }` 形かブロック形で書く。
システムごとに同じ検索関数を複製しない。

### 9. 公式ドキュメントによる補足
- （公式ドキュメント）失敗は例外ではなく「値が出ない」こと。範囲チェックしてからアクセスするのではなく、アクセス自体を条件にする（`if (Item := Items[I])`）。
- （公式ドキュメント）失敗し得る式は失敗コンテキスト（if の条件、for のヘッダ、`<decides>` 関数の本体など）にしか書けない。`<decides>` の無い関数で `X := Find[Name]` と裸で書くと 3512。`or` で既定値を付ければ if は要らない（2 の裏付け）。
- （公式ドキュメント）`A? or B? or Default` は左から試して最初に成功した値を返す。キャストのフォールバック（`type_a[X] or type_b[X]`）にも使える。左右の型が無関係だと結果が `any` になる（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md) の 6）。
- （公式ドキュメント）`MaybeObj?.Field` / `MaybeObj?.Method()` は空なら式全体が失敗し、メソッドは呼ばれない。`A?.B?.C` と連鎖できる。option のタプルは `Pair?(0)` で取り出しと要素アクセスを同時にできる。
- （公式ドキュメント）`<decides>` と `?t` の戻り値を組み合わせると、「処理の失敗」「該当なしで成功（空の option）」「値ありで成功」の3通りを表せる。
- （公式ドキュメント）`logic{}` の中身が失敗し得ない式（`logic{0}`）や空だとコンパイルエラー。成否を返すなら logic より `<decides>` で失敗させる方が Verse らしい書き方とされる。
- （公式ドキュメント）float → int の `Floor` / `Round` などは NaN・Inf で失敗するので `[]` で呼ぶ（2 の書き方の根拠）。`Round` は偶数丸め（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)）。
- （公式ドキュメント）v43.00 時点では map の1件削除の API は無く、for で作り直すのが公式の書き方（4 の裏付け）。

## アンチパターン
- 失敗式の結果を使うために毎回 `if ... else` を書く（`or` で足りる）。
- 削除のために map を option の配列で持つなど、構造を歪める。

## 関連
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [FailableRollback](FailableRollback.md)
