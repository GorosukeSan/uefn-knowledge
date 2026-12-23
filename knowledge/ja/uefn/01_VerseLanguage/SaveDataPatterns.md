# セーブデータ（persistable）の読み書きとスキーマ変更

> 要約: 退出した後の保存でエラーになる、項目を足したら値が消える、と困らないように、セーブを2つの入口にまとめる書き方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 入口は2つだけにします
セーブは`weak_map(player, save_data)`1つにまとめて、GetとSetの2つの入口からだけ触るようにします。どちらも`<decides><transacts>`にして、先頭で`IsActive`を確かめます。

というのも、退出済みのplayerをキーに永続weak_mapを読み書きすると、ランタイムエラーで落ちるからです。途中退出した直後のゲーム終了処理（報酬・購入・装備）で起きやすいです。

`player`に`IsValid`はなく、書くと3506になります。`IsValid`は`invalidatable`のメソッドで、playerにあるのは`IsActive<reads><decides>`です。`IsActive`は、そのplayerをmoduleのvar weak_mapのキーに使えるときに成功します。

## 書き方

### 1. 先頭でIsActiveを確かめる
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

入口が`<decides>`なので、呼び出す側は失敗したときの扱いを書かないとビルドが通りません。そのため、チェック漏れが起きないというわけです。

`GetCoins`のような公開関数は、失敗時の既定値（0 / false / 空 / 失敗enum）を中で決めてあげると、呼び出し側で確認しなくて済みます。

初期値はリテラルで書くのがオススメです。同じモジュールの定数を既定値にしたら「Linker cycle」になった、という実際のプロジェクトでの観察があります。公式ドキュメントが禁止しているのは初期化式での関数呼び出しで、定数の参照までは禁止していません。persistableに特有の制約なのかは要確認ですが、リテラルにしておけば両方を満たせます。

### 2. 更新はコピーして一部を上書き
更新するときは、`<constructor>`で全フィールドをコピーして、変えたい所だけ上書きします。下の例では、AddCoinsは全部成功したときだけ確定して、GetCoinsは失敗したら既定値にしています。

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

フィールドを追加したら、コピー用コンストラクタにも必ず追記してください。漏れると、ほかの更新のたびに、その値が既定値に戻ってしまいます。

委譲の前に書いた`Coins`はそのまま残り、コピー用コンストラクタの`Coins := Src.Coins`では上書きされません。公式ドキュメントには「委譲より前の初期化は無視される」とありますが、実機ではこう動きます（[ClassInitialization](ClassInitialization.md)）。

また、関数の引数にインデントのアーキタイプを直接書く形は、UEFNのビルドでエラーになった書き方と同じです（[CodingConventions](CodingConventions.md)の「式の書き方」）。`SetSaveData[Player, save_data:`の後で改行してフィールドを並べる形ではなく、上の例のようにローカルに作ってから渡してください。

通貨と解放フラグのような関連する値は、1回のSetにまとめて原子的にしましょう（[AtomicTransactions](AtomicTransactions.md)）。

### 3. 初期化は参加時に1か所で
途中参加の通知と、開始時にいるプレイヤーの走査の両方から初期化します。すでにあるレコードは上書きしないでください。参加の通知は開始時からいるプレイヤーにも届くことがあるので、二重に処理しないよう注意が必要です。

### 4. 入れられる型だけで表現する
`entity` / `concrete_subtype(entity)`は保存できません（3662）。アイテムなどは「ID文字列 → 個数」の`[string]int`で保存して、復元するときはIDからprefabへの対応表を引いてあげます。

### 5. スキーマ変更のルール
既定値付きのフィールドを追加する分には、今あるセーブもそのまま読めます。逆に、フィールドの削除や改名をすると、今あるセーブが読めなくなります。公開後は行わないでください（公開前でも、全参照が0件なのを確認します）。

将来の移行に備えて、`DataVersion`を持たせておきます。保存するIDは`enum<open><persistable>`にすると、後から値を追加できます。closedの`enum<persistable>`は公開後に追加できず、openにも変えられません。

使わなくなった値は消さずに、「無効化リスト」で扱います。enum値の綴りは、公開前に確定させておきましょう。

### 6. 復元が終わるまで保存しない
参加した直後は、インベントリなどがまだ空です。そのまま定期保存すると空で上書きしてしまうので、復元が完了するまで定期保存は止めておきます。

復元中に次の入退場が来たら、世代番号で古い処理を止めます（[SpawnGenerationGuard](SpawnGenerationGuard.md)）。なお、退出後は書き込めないため、定期保存の間に抜けた分は失われます。

### 7. ストア購入はセーブに書かない
entitlementの所有は、Epic側の情報が正しいモノです。セッション開始時と途中参加時に`/UnrealEngine.com/Marketplace`の`GetPurchasedEntitlements(Player, 具象の entitlement 型)<suspends>`で確認します。解放するのは、そのセッションの間だけです。

`/Fortnite.com/Marketplace`の方は`@deprecated`です。基底の`entitlement`を渡すと、永久に返ってこないので注意してください（[ApiBehaviorGotchas](ApiBehaviorGotchas.md)）。

参加直後の装備の復元は所有確認より先に走るので、確認が終わった後にもう一度復元してあげましょう。

### 8. 読み込みと保存の決まり
プレイヤーが参加すると、保存済みのデータがモジュールスコープのすべての永続weak_mapに読み込まれます。初めてのプレイヤーにはデータが無いので、読むときは「あれば使う、無ければ既定値」にします。

更新はvarフィールドを書き換えるのではなく、値ごと作り直して`set`します。また、intは保存時に64ビットまでで、範囲外は実行時エラーになるので、累積値は範囲を確認しましょう。

型の要件と公開後に変えられることは[PersistableTypeRules](PersistableTypeRules.md)、上限は[WeakMapScopes](WeakMapScopes.md)にまとめています。

### 9. 読み込みに失敗すると参加も失敗します
v44.10からは、保存済みレコードのデシリアライズに失敗すると、読み込み失敗として扱われて、プレイヤーの参加も失敗します。

v44.00までは、失敗しても成功扱いで何も読まずに始まり、次の保存で元のレコードを上書きしていました。

対策は、5のとおり公開後に型を壊さないことです（[PersistableTypeRules](PersistableTypeRules.md)の6）。ここは実機ではまだ確認していません。確かめるときは検証用の島だけで行い、公開中の島では試さないでください。

### 10. VerseVMの永続化の修正
`void`値の永続化がVerseVMで直り、BPVMとVerseVMで互換になりました。

もう1つ、VerseVMで永続化したmapに新しいキーを足しても、保存が起きないことがある不具合も直っています。もしv44.00より前にVerseVMで動かして「新しいキーを足したのに保存されなかった」場合は、この不具合の可能性があります。こちらも実機ではまだ確認していません。

## やりがちな失敗
あちこちで`SaveData[Player]`を直接読み書きすると、チェックが漏れてしまいます。`if (Player.IsValid[])`も書きがちですが、存在しません。

「無ければ作る」をセーブ以外の実行時の状態にまで広げると、設定漏れが見えなくなります（[OutcomeTypes](OutcomeTypes.md)）。初回に作るのは、セーブのGetだけの例外にしておきましょう。

## 確認したこと
- 公式ドキュメント: 型の要件、参加時の読み込み、値ごと作り直す更新、intの範囲、enumの公開後の規則。9はv44.10、10はv44.00のリリースノートです。
- digestの宣言: `IsActive`の条件と、基底の`entitlement`を渡すと返らないこと。
- 確認済み（v43.00）: 委譲の前に書いた値が残ること。`<constructor>`関数の中で書いてから同じクラスのコンストラクタへ委譲する形で、A=1・B=99と先に書いた値が残りました。
- ビルドで確認（v43.00）: [WeakMapScopes](WeakMapScopes.md)の上限。
- 要確認: 定数を既定値にすると「Linker cycle」になるのが、persistableに特有か一般的な制約か。
- 未検証: 9の読み込み失敗と10の修正（実機）。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
- [WeakMapScopes](WeakMapScopes.md)
- [OutcomeTypes](OutcomeTypes.md)
- [AtomicTransactions](AtomicTransactions.md)
- [ClassInitialization](ClassInitialization.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
