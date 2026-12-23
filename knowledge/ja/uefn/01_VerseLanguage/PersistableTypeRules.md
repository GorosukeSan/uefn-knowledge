# persistable 型の要件とスキーマ変更の規則

> 要約: セーブデータの型がエラーになる、公開した後で形を変えられない、とならないように、`class<final><persistable>`の条件と後から足せるモノを紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 最初に形がほぼ決まります
永続データの型は、`class<final><persistable>`か、persistableなstruct / enumで作ります。セーブデータの形は公開した後に戻せないので、最初のリリースでほぼ確定してしまいます。

条件は1つ外れるだけでもエラーになり、何を外したかでエラーの出方も変わります。entityやplayer、interfaceのような保存できない型を入れたくなることもあるので、型を作る前に一通り見ておきましょう。読み書きの入口の作り方は[SaveDataPatterns](SaveDataPatterns.md)で紹介しています。

### 1. persistable classの要件
| 要件 | 違反したとき |
|---|---|
| `<final>`を付ける | エラー |
| `<unique>`を付けない | エラー |
| 親クラス・interfaceを持たない | エラー |
| varフィールドを持たない | エラー |
| パラメトリックにしない（structも同じ） | エラー |
| フィールドの初期化式で関数を呼ばない | 3582 |

```verse
# 断片
profile_data := class<final><persistable>:
    Version:int = 1
    Coins:int = 0
    Owned:[]string = array{}
```

一番シンプルな形はこれです。`<final>`を付けて、フィールドは全部varなしで書き、初期値はそのまま値を書いてあげます。

### 2. フィールドに使える型
使えるのは、logic・int・float・string・char・char32と、それらのarray / map / option / tupleです。`<persistable>`の付いた自分のclass / struct / enumも入れられます。

逆に、any・comparable・type・rational・関数型・weak_map・interface型は使えません。`<persistable>`の無いenum / class / structも同じで、すべてエラーです（`entity`を入れた場合は3662）。playerやentityへの参照も保存できないので、IDの文字列などに置き換えてあげてください（[SaveDataPatterns](SaveDataPatterns.md)）。

### 3. intは64ビットまで
Verseのintは任意精度ですが、保存するときは64ビット符号付きになります。範囲外の値をシリアライズすると、実行時エラーになります。

テストでは出ずに本番で落ちる、という形になりやすい所です。スコアのような累積値は、保存する前に範囲を確認するかクランプしてあげましょう。

### 4. 更新は値ごと作り直す
varフィールドが無いので、一部だけ変えたいときも新しいインスタンスを作ります。それを`set Map[Key] = New`で置き換えると、差し替えは1回で起こります。

`set Map[K] = V`は失敗する可能性があるので、`<decides>`関数の中か`if (set ...) {}`で書いてください。更新は失敗時のロールバックに参加します。値が配列なら、`set Map[K][0] = ...`のように要素単位で更新することもできます。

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

ここまでの1〜4をまとめると、こんな感じです。`SaveReward`は、報酬を渡す処理からifの条件で呼び出します。失敗した場合は、書き込みごと取り消されます。

### 5. 保存先
保存先は、モジュールスコープの`var X:weak_map(player, t)`です。プレイヤーが参加すると、保存済みのデータがすべての永続weak_mapに読み込まれます。キーを1つ書き換えると、その値が次のセッション用に保存されます。

初めて来たプレイヤーには保存データが無いので、読むときは必ず「あれば使う、無ければ既定値」にしてください。全プレイヤー分が参加時に読み込まれるため、1人あたりのデータ量は抑えておきましょう。また、永続weak_mapは全体の読み取りや`set M = map{}`での全置換ができず、1エントリずつ扱います。

persistent varの数は、プロジェクト全体で6個が上限です。そのうちクラス以外の値のweak_mapは3個までで、超えると3502になります（[WeakMapScopes](WeakMapScopes.md)）。単純な値をweak_mapごとに分けず、persistableクラス1つのフィールドとしてまとめて持つのがオススメです。

### 6. 公開後に変えられること・変えられないこと
| 種類 | できる | できない |
|---|---|---|
| persistable class | 既定値付きフィールドの追加（旧データは既定値で補われる） | フィールドの削除・型変更 |
| persistable struct | — | フィールドの追加・削除 |
| `enum<open><persistable>` | 値の追加 | 値の削除 |
| `enum<persistable>`（closed） | — | 値の追加、openへの変更 |
| `<persistable>`属性 | — | 公開済みの型に後から付ける・外す |
| 永続変数（モジュールのweak_map） | 追加 | 削除・型の変更 |
| 型エイリアス・モジュールエイリアス | 追加・削除 | — |

もし将来増える前提のデータなら、structではなくclassにして、バージョン用のフィールドとopen enumを用意しておくのがオススメです。足せる場所を最初に作っておくというわけです。

v44.10からは、保存済みレコードの読み込み（デシリアライズ）に失敗すると、そのプレイヤーは参加にも失敗します。公開後に表の「できない」変更をすると、レコードを持っている人が参加できなくなる可能性があります。ここはまだ実機で確認していません（[SaveDataPatterns](SaveDataPatterns.md)の9）。

これらの規則がUEFNの島の公開でどこまで強制されるかも、まだ確認していません。公開時にエラーになるのか、既存のセーブが読めなくなるのかは分かりませんが、どちらにしても「できない」変更はしない前提で設計してください。

## やりがちな失敗
セーブデータをstructで作ると、後からフィールドを足せなくなります。保存するIDのenumをclosedにしてしまうのも、同じように後で困ります。

他にも、累積スコアを上限チェックなしで保存したり、「とりあえず」persistableにして後から外すつもりでいたりすると危ないです。

## 確認したこと
- 公式ドキュメント: 1〜6の要件と公開後の規則、v44.10からの読み込み失敗で参加も失敗すること（v44.10のリリースノート）。
- ビルドで確認（v43.00）: persistent varの数の上限と3502。
- 未検証: 読み込み失敗で参加できなくなる動き（実機）と、公開後の規則がUEFNの島の公開でどこまで強制されるか。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [WeakMapScopes](WeakMapScopes.md)
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
