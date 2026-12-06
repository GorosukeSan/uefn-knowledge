# weak_map のキー選び（player は永続、session は実行時）

> 要約: module スコープの `var X:weak_map(player, T)` は永続データ（セーブ）として扱われ、T は persistable でなければならない（3502）。実行時だけのプレイヤー別データやシングルトンの受け口は `weak_map(session, T)` に置く。persistent var はプロジェクト全体で 6 個まで、クラス以外の値の weak_map は 3 個まで（ビルドで確認（v43.00））。module スコープにグローバル状態を置くときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: ビルドで確認（v43.00）

## 問題 / 背景
- module スコープの `weak_map(player, …)` に component や配列など非 persistable な値を入れようとすると 3502。
- component 間でシングルトン（受け口・イベントハブ）を共有したいが、Verse にはグローバルな可変オブジェクトの置き場が module スコープの weak_map しかない。
- module スコープの永続 weak_map（persistent var）の数には上限があり、超えるとビルド時に 3502 になる（下の 5）。

## 解決策
### 1. 永続データ = `weak_map(player, persistable_class)`
セーブデータだけを置く。詳細は [SaveDataPatterns](SaveDataPatterns.md)。

### 2. セッション単位のグローバル受け口 = `weak_map(session, T)`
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
- 変更通知用の `event` を session データに持たせると、表示側・分析側が保存処理に依存せずに購読（Await）できる。

### 3. 実行時のプレイヤー別データ = session キーの中に player の map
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

### 4. 書き込みは失敗式
`set M[K] = V` は失敗しうる式なので `if (set M[K] = V) {}` や `option{set M[K] = V}` で包む。

### 5. persistent var の上限（ビルドで確認（v43.00））
| 対象 | 上限 | 超えたときのエラー |
|---|---|---|
| persistent var 全体（クラス値の `weak_map(player, class<final><persistable>)` など） | **プロジェクト全体で 6 個**。モジュールごとではない（別モジュールに 4 個ずつ置くと合計 8 個と数えられる） | 3502 `Only 6 persistent 'var's allowed (used N).`（該当する全行に出る） |
| そのうち、値の型がクラス以外（`weak_map(player, int)` など）の persistent weak_map | **3 個まで** | 3502（「class を値の型にすればフィールドを後から足せるが、int の weak_map は int を1つしか持てない」という趣旨の案内付き） |

- v43.00 のリリースノートの「weak_map の上限 1モジュールあたり 4 → 6」は、**モジュール単位と読めるので誤解を招く**。実際はプロジェクト全体で数えられる（v42 まではノート上「1モジュールあたり 4 個」。数え方は未確認）。
- 保存データは `<persistable>` クラス1つ（または少数）にまとめ、フィールドを足して拡張する。int などの単純な値を weak_map ごとに分けて保存しない（3個で頭打ちになり、後から拡張もできない）。
- 上限回避のために1つのクラスに詰めていた設計を分割する場合も、合計 6 個を超えない範囲で、既存セーブとの互換に注意する。
- 3502 はこの上限超過にも使われる（「未実装の言語機能」の総称番号。→ [CompileErrorCodes](CompileErrorCodes.md)）。

### 6. 公式ドキュメントによる補足
- （公式ドキュメント）モジュールスコープの `var` は単純な型では書けない（`var Score:int = 0` は 3502）。書けるのはキー型が `player`・`persistent_key`・セッションのキーの weak_map だけ。3502 の裏付け。
- （公式ドキュメント）モジュールスコープの weak_map は1エントリ単位でしか読み書きできない。全体の読み取り・`set M = map{}` での全置換・Length・反復はできない。全員分を回すならプレイヤーの一覧を別に持つ。
- （公式ドキュメント）weak_map の値の更新は失敗時のロールバックに参加する。
- 永続化する型の要件 → [PersistableTypeRules](PersistableTypeRules.md)。

## アンチパターン
- 一時的なプレイヤー状態を module の `weak_map(player, …)` に置く（3502、または意図せず永続化）。
- 退出済みプレイヤーをキーに永続 weak_map を触る（ランタイムエラー。`Player.IsActive[]` で確認）。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [PersistableTypeRules](PersistableTypeRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
