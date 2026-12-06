# 失敗コンテキストでの巻き戻し（if 条件・not の中で副作用を呼ばない）

> 要約: 状態を書き換える関数（`set` を含む `<transacts>` 関数、移動・テレポートなど）を `if` の条件節や `not` の中で呼ぶと、条件が失敗した瞬間にその副作用まで取り消される。ビルドは通るので「値が増えない」「動かない」無言バグになる。副作用のある呼び出しを書くとき・レビューするときに必ず確認する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- `if (...)` の条件節、`not` の中、`logic{}`/`option{}` の中、`<decides>` 関数の本体は「失敗コンテキスト」で、トランザクションとして扱われる。条件全体が失敗すると、その中で行われた `<transacts>` の書き換えはすべてロールバックされる。
- 典型例（実際のプロジェクトで起きた不具合）:
  - 撃破数を `set Kills += 1` してから「しきい値に達したか」を `logic` で返す関数を `if (AddKillAndCheck(Progress)?)` で呼んだ → しきい値未満で false → 条件失敗 → `set` も巻き戻り、カウントがずっと 1 のまま。
  - エンティティを動かして「跳ね返ったか」を `?T` で返す関数を `if (Entity.MoveAndCheckBounce(...)?)` で呼んだ → 跳ね返らない（false）と移動まで取り消され、何も動かなかった。
  - `if (not Character.TeleportTo[...])` / `not SwapAndAddItem[...]` → 成功しても `not` の失敗コンテキストのロールバックで効果が消える。
- 手掛かり: ログに `(Rolling Back)` 付きの Print が出る。
- **誤診の実例**: 「プレイヤーを次の床へ移す」処理が `if (not FortCharacter.TeleportTo[Target, Rotation]): Print("移動できませんでした")` の形だった。AI はコメントに「TeleportTo は成功が返るのに高さが変わらない（固定を外して移動する方法は効かない）」と書いて別の実装に切り替えたが、原因はこの巻き戻し。**「成功が返るのに位置や値が変わらない」はまず `not` / 条件節の中の副作用を疑う。** 同じ形が別の箇所にも残っており、効いていなかった（`if\(not .*\[` の grep で見つかった）。

## 解決策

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

#### 失敗しても残したい副作用の場合
数を増やして「しきい値に届いたか」を返す関数は、条件の外で呼んで戻り値を変数に受ける。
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

### 2. `<decides>` 関数の成否だけ欲しいときは `logic{}` で受ける
`not X[]` ではなく、いったん `logic{}` に受けてから `not Result?` で判定する。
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

### 3. 「成功時だけ確定させたい」ものは逆に条件の中に入れてよい
`<decides><transacts>` で「全部成功したら確定、どこかで失敗したら全部取り消し」を狙う処理は、条件内で呼ぶのが正しい使い方（→ [AtomicTransactions](AtomicTransactions.md)）。
判断基準: **失敗時にも残したい副作用か？** 残したいなら条件の外、成功時だけ残したいなら条件の中。

### 4. `not` の中で呼ぶものは成功しても巻き戻る
`not` は中身が成功したときに失敗する。つまり中身の副作用は「成功したときに」消える。副作用は `not` の外（成功側の分岐）で呼ぶ。

### 5. 公式ドキュメントによる裏付け
- （公式ドキュメント）if の条件・`<decides>` 関数の本体・`not` の中は投機的に実行され、失敗するとその中の `set` は、呼び出し先のメソッドの中の変更も含めてすべて取り消される。ビルドエラーにはならない。
- （公式ドキュメント）`if (not F[])` は F が成功すると `not` が失敗するので、F の効果が消える。失敗時だけ処理したいなら `if (F[]) {} else { ... }` と書くか、`Ok := logic{F[]}` を **if の外で** 束縛してから `if (not Ok?)` とする（2 の書き方）。`logic{}` を条件の中にそのまま書くと結局巻き戻る。
```verse
# 断片
if (Process[]) {} else:
    Print("failed")          # 成功時の効果は保持される
```
- （公式ドキュメント）`not` の中の効果は、中身が成功しても失敗しても残らない。`not not X` は「X が通るか」だけを状態を変えずに試す書き方として使える。

### 6. 実例と検出のしかた（ビルドで確認（v43.10。検出スクリプトの結果と修正後のビルドエラー 0））
- 本物だった例:
  - `if (Agent.TeleportTo[...], FacesYaw[...])` のように、成功させたい副作用（テレポート）の後に失敗しうる判定を同じ条件に並べる → 後ろが失敗した瞬間に移動ごと巻き戻る。
  - `<decides>` の条件の中でキャッシュを書く → 失敗のたびに巻き戻り、毎回探し直す（エラーにならない性能劣化）。
  - `option{Entity.AddTag(...)}`、`for` の生成節の中の再スキャンが他のフィールドを書き換える、`if (Inventory.AddItemDistribute(...).GetSuccess[])` のように付与と判定を 1 つの条件にまとめる。
- 直し方: 副作用を先に確定させ、結果を変数に受けてから判定する（1）。
- 問題ないもの: 「全部成功したときだけ確定したい」セーブ・購入・交換（3。条件の最後の節にあれば OK）。関数内のローカル `var` への `set`（外から見えない）。
- 検出のしかた: if の条件節 / for の節 / `not` の中 / `logic{}` / `option{}` / `<decides>` の本体にある書き換えを静的に拾うと誤検出が多い。「直接 set」と「呼び出し先が書き換える」を分けて呼び出し連鎖をたどると、候補を大きく絞れた。絞った候補を 1 件ずつ中身を読み、本物だけ直した。

### 7. `for` の条件部・フィルタにも副作用を置かない（片側だけ確認（v43.00〜v43.12））
- 先頭のアイテムを装備する処理を `for` の条件部（フィルタ）に入れると、失敗コンテキストの内側になり、副作用が巻き戻しの対象になる。単純な `for` のループ本体に書き直す。
- 持ち物からの取り外し（`RemoveItem` / `Unequip`）を `if` の条件内で呼ぶと、後続の判定が失敗したときに取り外しごと巻き戻る。結果を変数で受けてから調べる（1）。

## アンチパターン
- `if (Manager.UpdateAndCheck(X)?)` のように「更新して真偽を返す」関数を条件で呼ぶ。
- `if (not Inventory.AddItem[...])` で失敗時処理を書く（成功しても付与が取り消される）。v43 digest の `inventory_component.AddItemDistribute` / `RemoveItem` は失敗せず `result` を返す形なので、`R := Inv.AddItemDistribute(Item)` を条件の外で受けてから `if (R.GetError[])` で判定する。
- for のフィルター節や `option{}` の中で状態を書き換える関数を呼ぶ。
- 「ビルドが通ったから大丈夫」とみなす。ロールバックはコンパイルエラーにならない（no_rollback な関数の場合だけ 3512 で止まる → [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)）。
- 「成功が返るのに動かない」を物理・スタシス・タイミングのせいにして別の実装へ逃げる。先に `if\(not .*\[` と「条件節の中の `set` / 移動」を grep する。

## 関連
- [AtomicTransactions](AtomicTransactions.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
