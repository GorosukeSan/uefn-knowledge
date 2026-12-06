# persistable 型の要件とスキーマ変更の規則

> 要約: 永続データの型は `class<final><persistable>`（または persistable な struct / enum）で、var フィールド・親クラス・interface・unique・パラメトリックはどれも不可。int は 64 ビットまで。公開後は削除・型変更ができず、追加できるのは「既定値付きのフィールドを class に」「値を open enum に」だけ。セーブデータの型を設計するときに参照する（読み書きの入口は [SaveDataPatterns](SaveDataPatterns.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- persistable の要件は1つでも外れるとエラーになり、要件によって診断が違う（3582 は初期化式での関数呼び出し）。
- 保存できない型（entity・player・interface など）を入れたくなる。
- セーブデータの形は公開後に戻せず、最初のリリースでほぼ確定する。

## 解決策
### 1. persistable class の要件（公式ドキュメント）
| 要件 | 違反したとき |
|---|---|
| `<final>` を付ける | エラー |
| `<unique>` を付けない | エラー |
| 親クラス・interface を持たない | エラー |
| var フィールドを持たない | エラー |
| パラメトリックにしない（struct も同じ） | エラー |
| フィールドの初期化式で関数を呼ばない | 3582 |
```verse
# 断片
profile_data := class<final><persistable>:
    Version:int = 1
    Coins:int = 0
    Owned:[]string = array{}
```

### 2. フィールドに使える型（公式ドキュメント）
- 使える: logic・int・float・string・char・char32、それらの array / map / option / tuple、`<persistable>` の付いたユーザー定義の class / struct / enum。
- 使えない（すべてエラー。`entity` を入れた場合は 3662）: any・comparable・type・rational・関数型・weak_map・interface 型・`<persistable>` の無い enum / class / struct。player や entity への参照も保存できないので、ID の文字列などに置き換える（→ [SaveDataPatterns](SaveDataPatterns.md)）。

### 3. int は 64 ビットまで（公式ドキュメント）
Verse の int は任意精度だが、保存時は 64 ビット符号付き。範囲外の値をシリアライズすると実行時エラー。テストでは出ず本番で落ちる形になりやすいので、累積値は保存前に範囲を確認するかクランプする。

### 4. 更新は値ごと作り直す（公式ドキュメント）
var フィールドが無いので、一部だけ変えた新しいインスタンスを作って `set Map[Key] = New` で置き換える。差し替えは1回で起こる。`set Map[K] = V` は失敗し得るので、`<decides>` 関数の中か `if (set ...) {}` で書く。更新は失敗時のロールバックに参加する。値が配列なら `set Map[K][0] = ...` のような要素単位の更新はできる。

1〜4 をまとめた例（読み書きの入口の作り方は [SaveDataPatterns](SaveDataPatterns.md)）:
```verse
using { /Verse.org/Simulation }

# 保存する種類は open enum にする（公開後も値を足せる）
reward_kind<public> := enum<open><persistable>:
    Coin
    Gem

# 後からフィールドを足さない小さな値の組は struct でもよい（struct は公開後にフィールドを足せない）
grid_pos<public> := struct<persistable>:
    X<public>:int = 0
    Y<public>:int = 0

# セーブデータ本体は class<final><persistable>。var・親クラス・<unique> は持たない。既定値はリテラル
profile_data<public> := class<final><persistable>:
    Version<public>:int = 1
    Coins<public>:int = 0
    LastReward<public>:?reward_kind = false
    Checkpoint<public>:grid_pos = grid_pos{}

# 保存先は module 直下の weak_map
var Profiles:weak_map(player, profile_data) = map{}

# 保存する値の上限（64 ビットに収まる範囲でゲームとして決める）
MaxCoins<public>:int = 1000000000

# 更新は値ごと作り直す。全フィールドを書いた新しいインスタンスを返す
WithReward<public>(Src:profile_data, Kind:reward_kind, Amount:int)<transacts>:profile_data =
    profile_data:
        Version := Src.Version
        Coins := Min(Src.Coins + Amount, MaxCoins)   # 保存前にクランプする
        LastReward := option{Kind}
        Checkpoint := Src.Checkpoint

# 報酬を記録する。報酬を渡す処理から if の条件で呼ぶ。失敗したら書き込みごと取り消される
SaveReward<public>(Player:player, Kind:reward_kind, Amount:int)<decides><transacts>:void =
    Player.IsActive[]
    Current := Profiles[Player] or profile_data{}   # 未保存なら既定値
    set Profiles[Player] = WithReward(Current, Kind, Amount)
```
（型チェック済み・v44.00）

### 5. 保存先（公式ドキュメント）
- モジュールスコープの `var X:weak_map(player, t)`。プレイヤーが参加すると、保存済みのデータがすべての永続 weak_map に読み込まれる。キーを1つ書き換えると、その値が次のセッション用に保存される。
- 未保存のプレイヤーに備えて、読むときは必ず「あれば使う、無ければ既定値」にする。
- 全プレイヤー分が参加時に読み込まれるので、1人あたりのデータ量を抑える。
- 永続 weak_map は全体の読み取り・`set M = map{}` での全置換ができない（1エントリずつ）。
- 数の上限: persistent var はプロジェクト全体で 6 個、そのうちクラス以外の値の weak_map は 3 個まで。超えると 3502（ビルドで確認（v43.00）→ [WeakMapScopes](WeakMapScopes.md)）。単純な値を weak_map ごとに分けず、persistable クラス1つのフィールドとして持つ。

### 6. 公開後に変えられること・変えられないこと（公式ドキュメント）
| 種類 | できる | できない |
|---|---|---|
| persistable class | 既定値付きフィールドの追加（旧データは既定値で補われる） | フィールドの削除・型変更 |
| persistable struct | — | フィールドの追加・削除 |
| `enum<open><persistable>` | 値の追加 | 値の削除 |
| `enum<persistable>`（closed） | — | 値の追加、open への変更 |
| `<persistable>` 属性 | — | 公開済みの型に後から付ける・外す |
| 永続変数（モジュールの weak_map） | 追加 | 削除・型の変更 |
| 型エイリアス・モジュールエイリアス | 追加・削除 | — |
- 将来増える前提のデータは、struct ではなく class、バージョン用のフィールド、open enum で設計する。
- 未検証: これらの規則が UEFN の島の公開でどこまで強制されるか（公開時エラーになるのか、既存セーブが読めなくなるのか）は未確認。どちらにしても行わない前提で設計する。

## アンチパターン
- セーブデータを struct で作る（後からフィールドを足せない）。
- 保存する ID の enum を closed にする。
- 累積スコアを上限チェックなしで保存する。
- 「とりあえず」persistable にしておき、後から外す前提にする。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [WeakMapScopes](WeakMapScopes.md)
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
