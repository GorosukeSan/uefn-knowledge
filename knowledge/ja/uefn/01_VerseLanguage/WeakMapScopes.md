# weak_map のキー選び（player は永続、session は実行時）

> 要約: プレイヤー別のデータを`weak_map`に置いたら3502でビルドが通らない、そんなときのキーの選び方と、persistent varの数の上限を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: ビルドで確認（v43.00）

moduleスコープに`var X:weak_map(player, T)`と書くと、永続データ（セーブ）として扱われます。そのためTはpersistableでなければならず、componentや配列などの非persistableな値を入れようとすると3502になります。

一方で、component同士でイベントハブのようなシングルトンを共有したい場面もあるはずです。Verseでグローバルな可変オブジェクトを置ける場所は、moduleスコープの`weak_map`しかありません。そこで、キーを使い分けます。

## キーの使い分け

### 1. 永続データは`weak_map(player, persistable_class)`
ここにはセーブデータだけを置きます。詳しくは[SaveDataPatterns](SaveDataPatterns.md)を見てください。

### 2. セッション全体で共有する受け口は`weak_map(session, T)`
```verse
using { /Verse.org/Simulation }

# ゲーム中の出来事の種類
game_action<public> := enum:
    Scored
    Eliminated

# 出来事を受け取るハブ。セッションに 1 つ置き、記録や表示の component が共有する
event_hub<public> := class:
    ActionEvent<public>:event(game_action) = event(game_action){}

    Receive<public>(Action:game_action):void =
        ActionEvent.Signal(Action)

# セッション単位のグローバル受け口（module 直下に置く。永続化はされない）
var Hubs:weak_map(session, event_hub) = map{}

# ハブを作る側（ゲームの管理側）が開始時に 1 回呼ぶ
RegisterHub<public>(Hub:event_hub):void =
    if (set Hubs[GetSession()] = Hub) {}

# 出来事を知らせる側が呼ぶ
Report<public>(Action:game_action):void =
    if (Hub := Hubs[GetSession()]):      # 未登録なら何もしない
        Hub.Receive(Action)

# 受け取る側の例。表示の処理（suspends の文脈）から WatchActions を呼ぶ
action_logger<public> := class:
    WatchActions<public>()<suspends>:void =
        if (Hub := Hubs[GetSession()]):
            loop:
                Action := Hub.ActionEvent.Await()
                case (Action):
                    game_action.Scored => Print("得点")
                    game_action.Eliminated => Print("撃破")
```
（型チェック済み・v44.00）

出来事を知らせる側はReportを呼ぶだけで、受け取る側はハブのイベントをAwaitします。このように通知用の`event`をsessionのデータに持たせておくと、表示や分析の処理が、保存処理に依存せずに受け取れます。

気を付けたいのは、ラウンドごとに消える前提にしないことです。`session`は「ラウンドごとに1つ」と説明されていますが、ラウンド単位の挙動には頼らないよう注意書きもあります。`weak_map(session, int)`の値が次のラウンドにも残った、という記録もあります（こちらはまだ確認していません）。

どちらの動きでも困らないように、ラウンドで戻したい値は、ラウンド開始時に自分で初期化してあげましょう。

### 3. 実行時だけのプレイヤー別データはsessionキーの中に入れる
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 実行時だけのプレイヤー別データ。session キーの中に player の map を持つ（永続化しない）
var Runtime:weak_map(session, [player][]component) = map{}

# プレイヤーに付けた component を覚えておく。付ける処理から呼ぶ
RememberComponent<public>(Player:player, Added:component):void =
    Current := Runtime[GetSession()] or map{}
    Owned := Current[Player] or array{}
    var Updated:[player][]component = Current
    if (set Updated[Player] = Owned + array{Added}) {}
    if (set Runtime[GetSession()] = Updated) {}   # 書き込みは失敗式（4）

# 覚えた component を返す。無ければ空の配列
ComponentsOf<public>(Player:player)<transacts>:[]component =
    if (Current := Runtime[GetSession()], Owned := Current[Player]):
        Owned
    else:
        array{}
```
（型チェック済み・v44.00）

セーブはしたくないけれど、プレイヤーごとに覚えておきたい場合はこの形です。sessionをキーにした`weak_map`の中に、playerのmapを持たせてあげます。

### 4. 書き込みは失敗する可能性がある
`set M[K] = V`は失敗する可能性がある式です。`if (set M[K] = V) {}`や`option{set M[K] = V}`で包んで書きます。

### 5. persistent varには上限がある
| 対象 | 上限 | 超えたときのエラー |
|---|---|---|
| persistent var全体（クラス値の`weak_map(player, class<final><persistable>)`など） | プロジェクト全体で6個。モジュールごとではなく、別のモジュールに4個ずつ置くと合計8個になります | 3502 `Only 6 persistent 'var's allowed (used N).`（該当する全行に出ます） |
| そのうち、値の型がクラス以外（`weak_map(player, int)`など）のpersistent weak_map | 3個まで | 3502（classを値の型にすればフィールドを後から足せるが、intの`weak_map`はintを1つしか持てない、という案内付き） |

v43.00のリリースノートには「weak_mapの上限1モジュールあたり4 → 6」とあります。モジュール単位の上限のように読めますが、実際はプロジェクト全体で数えられます。v42まではリリースノート上「1モジュールあたり4個」で、数え方は確認していません。

保存データは、`<persistable>`クラス1つ（または少数）にまとめて、フィールドを足して広げていくのがオススメです。intのような単純な値を`weak_map`ごとに分けて保存すると、3個で頭打ちになり、後から拡張もできません。

もし、上限を避けるために1つのクラスへ詰めていた設計を分ける場合は、合計6個を超えないようにします。すでにあるセーブとの互換にも注意してください。

ちなみに3502は「未実装の言語機能」をまとめて表す番号で、この上限を超えたときにも使われます（[CompileErrorCodes](CompileErrorCodes.md)）。

### 6. そのほかの決まりごと
moduleスコープの`var`は、単純な型では書けません。たとえば`var Score:int = 0`は3502です。書けるのは、キーの型が`player`・`persistent_key`・セッションのキーの`weak_map`だけです。

また、moduleスコープの`weak_map`は、1エントリずつしか読み書きできません。全体の読み取り、`set M = map{}`での丸ごと置き換え、Length、反復は使えないため、全員分を回したい場合はプレイヤーの一覧を別に持っておきます。

`weak_map`の値の更新は、失敗したときのロールバックの対象にもなります。永続化できる型の条件は[PersistableTypeRules](PersistableTypeRules.md)にまとめています。

## やりがちな失敗
一時的なプレイヤーの状態を、moduleの`weak_map(player, …)`に置いてしまうことです。3502になるか、思っていなかったのに永続化されてしまいます。

もう1つは、退出したプレイヤーをキーにして永続の`weak_map`を触ってしまうことです。ランタイムエラーになるので、先に`Player.IsActive[]`で確認してあげましょう。

## 確認したこと
- ビルドで確認（v43.00）: 5のpersistent varの上限。
- 型チェック済み（v44.00）: 2と3のコード。
- 未検証: sessionの`weak_map`の値が次のラウンドに残るかどうか（2023-08時点の公開投稿にある記録です）。
- 2の`session`の説明はdigest（v44.00）、6の内容は公式ドキュメントの記載をもとにしていて、`var`で3502になることの裏付けにもなっています。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [PersistableTypeRules](PersistableTypeRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
