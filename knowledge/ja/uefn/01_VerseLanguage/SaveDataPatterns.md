# セーブデータ（persistable）の読み書きとスキーマ変更

> 要約: セーブは `weak_map(player, save_data)` 1つに集約し、`IsActive` を確かめる `<decides><transacts>` の入口2つ（Get/Set）以外から触らない。更新は `<constructor>` による全フィールドコピー＋一部上書き。persistable に entity は入れられず（3662）、フィールド削除は既存セーブを壊す。永続化コードを書く・変更するときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- 退出済みの player をキーに永続 weak_map を読み書きするとランタイムエラーで落ちる。途中退出直後のゲーム終了処理（報酬・購入・装備）で起きやすい。
- `player` に `IsValid` は無い（3506）。`IsValid` は `invalidatable` のメソッド。player にあるのは `IsActive<reads><decides>`（digest の宣言: 「module の var weak_map のキーに使えるときに成功する」）。
- 退出後は書き込めないので、定期保存の間に抜けた分は失われる。
- 参加直後はインベントリ等が空で、そのまま定期保存すると空で上書きされる。

## 解決策
### 1. 入口は2つだけ、先頭で IsActive
```verse
# 断片（全体は 2 の完全な例）
save_data := class<final><persistable>:
    DataVersion:int = 1             # 既定値はリテラル（同 module の定数だと Linker cycle）
    Coins:int = 0
    Unlocked:[]string = array{}

var SaveData:weak_map(player, save_data) = map{}

GetSaveData<public>(Player:player)<decides><transacts>:save_data =
    Player.IsActive[]
    if (Data := SaveData[Player]) then Data
    else:
        New := save_data{}
        set SaveData[Player] = New   # 失敗を握りつぶさない
        New

SetSaveData<public>(Player:player, Data:save_data)<decides><transacts>:void =
    Player.IsActive[]
    set SaveData[Player] = Data
```
- 要確認: 公式ドキュメントは初期化式での関数呼び出しを禁止しているが、定数の参照までは禁止していない。「同じモジュールの定数を既定値にすると Linker cycle になった」は実際のプロジェクトでの観察で、persistable に特有か一般的な制約かは未確認。既定値をリテラルにしておけば両方を満たす。
- 入口が `<decides>` なので、呼び出し側は失敗時の扱いを書かないとビルドが通らず、チェック漏れが起きない。
- 公開関数（`GetCoins` 等）は失敗時の既定値（0 / false / 空 / 失敗 enum）を内部で決め、呼び出し側に確認を要求しない。

### 2. 更新はコンストラクタでコピーして一部を上書き
1 と 2 をまとめた例。更新は「全部成功したときだけ確定する」形（`AddCoins`）、公開の読み取りは「失敗したら既定値にする」形（`GetCoins`）にする。
```verse
using { /Verse.org/Simulation }

# セーブデータの型。既定値はリテラルで書く
save_data<public> := class<final><persistable>:
    DataVersion<public>:int = 1
    Coins<public>:int = 0
    Unlocked<public>:[]string = array{}

# 保存先は module 直下の weak_map 1 つ。直接触るのは下の入口 2 つだけ
var SaveData:weak_map(player, save_data) = map{}

# 入口 1: 読む。退出済みなら失敗する。未保存なら初回だけ作る
GetSaveData<public>(Player:player)<decides><transacts>:save_data =
    Player.IsActive[]
    if (Data := SaveData[Player]):
        Data
    else:
        New := save_data{}
        set SaveData[Player] = New   # 失敗を握りつぶさない
        New

# 入口 2: 書く。退出済みなら失敗する
SetSaveData<public>(Player:player, Data:save_data)<decides><transacts>:void =
    Player.IsActive[]
    set SaveData[Player] = Data

# 全フィールドをコピーするコンストラクタ。<decides><transacts> の入口から呼ぶので <transacts> 必須
MakeSaveData<public><constructor>(Src:save_data)<transacts> := save_data:
    DataVersion := Src.DataVersion
    Coins := Src.Coins
    Unlocked := Src.Unlocked

# 全部成功したときだけ確定する場合: 失敗すれば書き込みも取り消される
AddCoins<public>(Player:player, Amount:int)<decides><transacts>:void =
    Current := GetSaveData[Player]
    # 関数の引数に直接アーキタイプを書かず、いったんローカルに作る
    Updated := save_data:
        Coins := Current.Coins + Amount      # 委譲の前に書いた値が残る
        MakeSaveData<constructor>(Current)
    SetSaveData[Player, Updated]

# 失敗したら既定値にする場合: 公開関数は既定値を内部で決め、呼び出し側に確認を求めない
GetCoins<public>(Player:player)<transacts>:int =
    if (Data := GetSaveData[Player]):
        Data.Coins
    else:
        0

# 呼ぶ側の class。報酬を渡す処理から GiveReward を呼ぶ
coin_rewarder<public> := class:
    GiveReward<public>(Player:player, Amount:int):void =
        if (AddCoins[Player, Amount]):
            Print("所持コイン {GetCoins(Player)}")
        else:
            Print("保存できなかった（退出済みなど）")
```
（型チェック済み・v44.00）
- 関数の引数にインデントのアーキタイプを直接書く形（`SetSaveData[Player, save_data:` の後で改行してフィールドを並べる形）は、UEFN のビルドでエラーになった書き方と同じ（→ [CodingConventions](CodingConventions.md) の「式の書き方」）。上の例のようにローカルに作ってから渡す。
- **フィールドを追加したらコピー用コンストラクタにも必ず追記する**。漏れると他の更新のたびにその値が既定値に戻る。
- 委譲の前に書いた `Coins` は残り、コピー用コンストラクタの `Coins := Src.Coins` で上書きされない。確認済み（v43.00。`<constructor>` 関数の中で書いてから同じクラスのコンストラクタへ委譲する形で、A=1・B=99 と先に書いた値が残った）。公式ドキュメントの「委譲より前の初期化は無視される」とは違うが、実機を正とする（→ [ClassInitialization](ClassInitialization.md)）。
- 関連する値（通貨と解放フラグ）は1回の Set にまとめて原子的にする（→ [AtomicTransactions](AtomicTransactions.md)）。

### 3. 初期化は参加時に1か所で
途中参加の通知と、開始時の既存プレイヤー走査の両方から初期化する。既存レコードは上書きしない。参加通知は開始時の既存プレイヤーにも届くことがあるので二重処理に注意。

### 4. persistable に入れられる型だけで表現する（3662）
`entity` / `concrete_subtype(entity)` は不可。アイテム等は「ID 文字列 → 個数」の `[string]int` で保存し、復元時は ID→prefab の対応表から引く。

### 5. スキーマ変更のルール
- 既定値付きフィールドの追加は既存セーブもそのまま読める。
- フィールドの削除・改名は既存セーブを読めなくする。公開後は行わない（公開前でも全参照 0 件を確認）。
- `DataVersion` を持たせて将来の移行に備える。
- 保存する ID は `enum<open><persistable>` にして後から値を追加できるようにする（公式ドキュメント: closed の `enum<persistable>` は公開後に値を追加できず、open にも変えられない）。廃止した値は消さず「無効化リスト」で扱う。enum 値の綴りは公開前に確定させる。

### 6. 復元が終わるまで保存しない
参加直後の復元処理が完了するまで定期保存を止める。復元中に次の入退場が来たら世代番号で古い処理を止める（→ [SpawnGenerationGuard](SpawnGenerationGuard.md)）。

### 7. ストア購入（entitlement）の所有はセーブに書かない
所有の正は Epic 側。セッション開始時・途中参加時に `/UnrealEngine.com/Marketplace` の `GetPurchasedEntitlements(Player, 具象の entitlement 型)<suspends>` で確認し（`/Fortnite.com/Marketplace` 版は `@deprecated`。基底の `entitlement` を渡すと永久に返らないと digest に明記 → [ApiBehaviorGotchas](ApiBehaviorGotchas.md)）、そのセッションの間だけ解放する。参加直後の装備復元は所有確認より先に走るので、確認完了後に再度復元する。

### 8. 公式ドキュメントによる補足
- （公式ドキュメント）プレイヤーが参加すると、保存済みのデータがモジュールスコープのすべての永続 weak_map に読み込まれる。未保存のプレイヤーに備えて、読むときは「あれば使う、無ければ既定値」にする（1 の Get の裏付け）。
- （公式ドキュメント）更新は var フィールドを書き換えるのではなく、値ごと作り直して `set` する（2 の裏付け）。
- （公式ドキュメント）int は保存時 64 ビットまで。範囲外は実行時エラーなので、累積値は範囲を確認する。
- 型の要件・公開後に変えられること → [PersistableTypeRules](PersistableTypeRules.md)。上限は [WeakMapScopes](WeakMapScopes.md)（v43.00 ビルドで確認）。

## アンチパターン
- 各所で `SaveData[Player]` を直接読み書きする。
- 「無ければ作る」をセーブ以外の実行時状態にも広げる（設定漏れが見えなくなる → [OutcomeTypes](OutcomeTypes.md)）。セーブの Get だけは例外的に初回作成を行う。
- `if (Player.IsValid[])` を書く（存在しない）。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
- [WeakMapScopes](WeakMapScopes.md)
- [OutcomeTypes](OutcomeTypes.md)
- [AtomicTransactions](AtomicTransactions.md)
- [ClassInitialization](ClassInitialization.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
