# 失敗コンテキストでの巻き戻し（if 条件・not の中で副作用を呼ばない）

> 要約: ビルドは通るのに「値が増えない」「キャラクターが動かない」というときのページです。`if`の条件や`not`の中で状態を書き換える関数を呼ぶと、条件が失敗した瞬間に書き換えまで取り消されます。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 何が起きているのか
`if (...)`の条件、`not`の中、`logic{}`や`option{}`の中、`<decides>`関数の本体は「失敗コンテキスト」です。ここはトランザクションとして扱われるので、条件全体が失敗すると、中で行った`<transacts>`の書き換えがすべて取り消されます。

例えば、撃破数を`set Kills += 1`してから「しきい値に届いたか」を`logic`で返す関数を、`if (AddKillAndCheck(Progress)?)`で呼んだとします。しきい値未満だとfalseになって条件が失敗し、`set`まで巻き戻るので、カウントはずっと1のままです。

エンティティを動かして「跳ね返ったか」を`?T`で返す関数を、`if (Entity.MoveAndCheckBounce(...)?)`で呼ぶのも同じです。跳ね返らないときは移動まで取り消されて、何も動きません。`if (not Character.TeleportTo[...])`や`not SwapAndAddItem[...]`のように`not`で囲むと、成功した場合でも効果が消えます。

手掛かりになるのは、ログに出る`(Rolling Back)`の付いたPrintです。

実際に誤診したことがあるのが、次の床へプレイヤーを移す処理で`if (not FortCharacter.TeleportTo[Target, Rotation]): Print("移動できませんでした")`と書いていた例です。AIは「成功が返るのに高さが変わらない（固定を外して移動する方法は効かない）」と判断して、別の実装に切り替えました。ですが、原因はこの巻き戻しでした。

「成功が返るのに位置や値が変わらない」場合は、まず`not`や条件の中の書き換えを疑いましょう。このときは同じ形が別の箇所にも残っていて、そこも効いていませんでした。`if\(not .*\[`のgrepで見つかりました。

## 直し方

### 1. 副作用のある呼び出しは条件の外で行い、結果だけを判定する
```verse
# 断片
Bounced := Entity.MoveAndCheckBounce(Velocity, DeltaTime)   # 条件の外で呼ぶ（移動は確定）
if (Reflected := Bounced?):
    OnBounced(Reflected)

ReachedThreshold := AddKillAndCheck(Progress)            # set は確定
if (ReachedThreshold?):
    GrantReward()
```

先に普通の文で呼んでしまえば、書き換えはそこで確定します。ifでは返ってきた値を見るだけです。

#### 失敗しても残したい副作用の場合
数を増やして「しきい値に届いたか」を返すような関数は、条件の外で呼んで、戻り値を変数に受けてください。

```verse
using { /Verse.org/Simulation }

# 撃破数を数える class。撃破イベントのハンドラから OnEliminated を呼ぶ
kill_tracker<public> := class:
    Threshold<public>:int = 5
    var Kills:int = 0

    # 書き換えてから、しきい値に届いたかを返す（状態を変える関数）
    AddKillAndCheck<public>()<transacts>:logic =
        set Kills += 1
        logic{Kills >= Threshold}

    OnEliminated<public>():void =
        # 失敗しても残したい副作用は条件の外で呼ぶ。set はここで確定する
        Reached := AddKillAndCheck()
        # 条件では戻り値だけを判定する
        if (Reached?):
            GrantReward()

    GrantReward<public>():void =
        Print("報酬を渡す（撃破 {Kills}）")
```
（型チェック済み・v44.00）

### 2. `<decides>`関数の成否だけ欲しいときは`logic{}`で受ける
`not X[]`と書かずに、いったん`logic{}`に受けてから`not Result?`で判定します。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# プレイヤーを次の床へ移す class。ラウンドを切り替える処理から MoveToNextFloor を呼ぶ
floor_mover<public> := class:
    MoveToNextFloor<public>(Character:fort_character, Target:vector3, Rotation:rotation):void =
        # 成否だけ欲しい: 条件の外で logic{} に受ける。成功した移動は確定する
        Moved := logic{Character.TeleportTo[Target, Rotation]}
        if (not Moved?):
            Print("[exit] teleport failed")
```
（型チェック済み・v44.00）

テレポートに成功した場合の移動が、ちゃんと残るようになります。

### 3. 「成功したときだけ確定させたい」ものは条件の中でOK
`<decides><transacts>`で「全部成功したら確定、どこかで失敗したら全部取り消し」にしたい処理は、条件の中で呼ぶのが正しい使い方です（→ [AtomicTransactions](AtomicTransactions.md)）。

迷ったときは、失敗したときにも残したい書き換えかどうかで判断します。残したいなら条件の外、成功したときだけ残したいなら条件の中です。

### 4. `not`の中で呼ぶものは、成功しても巻き戻る
`not`は、中身が成功すると失敗します。つまり、中の書き換えは「成功したときに」消えてしまいます。副作用は`not`の外の、成功した側の分岐で呼んでください。

### 5. 公式ドキュメントによる裏付け
ifの条件、`<decides>`関数の本体、`not`の中は、いったん試しに実行されます。失敗すると、中の`set`は呼び出し先のメソッドの中の変更も含めて全部取り消されます。しかもビルドエラーにはなりません。

`if (not F[])`は、Fが成功すると`not`が失敗するので、Fの効果が消えます。失敗したときだけ処理したい場合は、`if (F[]) {} else { ... }`と書くか、`Ok := logic{F[]}`をifの外で受けてから`if (not Ok?)`にしてください。`logic{}`を条件の中にそのまま書くと、結局巻き戻ります。

```verse
# 断片
if (Process[]) {} else:
    Print("failed")          # 成功時の効果は保持される
```

`not`の中の効果は、中身が成功しても失敗しても残りません。そのため`not not X`は、状態を変えずに「Xが通るか」だけを試す書き方として使えます。

### 6. よくある例と探し方
実際に問題になったのは、こんな形です。`if (Agent.TeleportTo[...], FacesYaw[...])`のように、成功させたいテレポートの後ろに、失敗する可能性がある判定を同じ条件で並べた場合。後ろが失敗した瞬間に、移動ごと巻き戻ります。

`<decides>`の条件の中でキャッシュを書くと、失敗するたびに巻き戻って毎回探し直すことになります。エラーは出ずに、重くなるだけなので気づきにくいです。

ほかにも、`option{Entity.AddTag(...)}`や、forの生成節の中の再スキャンがほかのフィールドを書き換える形があります。`if (Inventory.AddItemDistribute(...).GetSuccess[])`のように、付与と判定を1つの条件にまとめるのもそうです。

直し方は1と同じで、先に書き換えを確定させて、結果を変数に受けてから判定します。

逆に、セーブや購入、交換のように「全部成功したときだけ確定したい」ものは問題ありません（3。条件の最後の節にあればOKです）。関数の中のローカル`var`への`set`も、外から見えないので大丈夫です。

コードから探すときは、ifの条件やforの節、`not`の中、`logic{}`、`option{}`、`<decides>`の本体にある書き換えを拾うだけだと、誤検出が多くなります。「直接set」と「呼び出し先が書き換える」を分けて、呼び出しの連鎖をたどると候補を大きく絞れます。あとは1件ずつ中身を読んで、本物だけ直しましょう。

### 7. `for`の条件部やフィルターにも副作用を置かない
先頭のアイテムを装備する処理を`for`の条件部（フィルター）に入れると、失敗コンテキストの内側になり、装備まで巻き戻しの対象になります。普通の`for`のループ本体に書き直してください。

持ち物を外す`RemoveItem`や`Unequip`を`if`の条件の中で呼んだ場合も、後ろの判定が失敗すると取り外しごと巻き戻ります。結果を変数で受けてから調べましょう（1）。

## やりがちな失敗
`if (Manager.UpdateAndCheck(X)?)`のように「更新して真偽を返す」関数を条件で呼ぶ形が、いちばんよくあります。forのフィルターや`option{}`の中で書き換える関数を呼ぶのも同じです。

`if (not Inventory.AddItem[...])`で失敗時の処理を書くと、成功しても付与が取り消されます。v43のdigestの`inventory_component.AddItemDistribute`と`RemoveItem`は失敗せずに`result`を返す形です。そのため`R := Inv.AddItemDistribute(Item)`を条件の外で受けてから、`if (R.GetError[])`で判定します。

ビルドが通ったから大丈夫、とは考えないでください。巻き戻りはコンパイルエラーになりません（3512で止まるのはno_rollbackの関数の場合だけです → [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)）。

「成功が返るのに動かない」のを物理やスタシス、タイミングのせいにして別の実装へ逃げる前に、`if\(not .*\[`と「条件の中の`set`や移動」をgrepしてみましょう。

## 確認したこと
- 公式ドキュメント: 失敗コンテキストで書き換えが取り消されること（5）。
- ビルドで確認（v43.10）: 6の実例を検出して直し、ビルドエラーが0になること（検出スクリプトの結果）。
- 片側だけ確認（v43.00〜v43.12）: `for`の条件部と取り外しの巻き戻り（7）。

## 関連
- [AtomicTransactions](AtomicTransactions.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
