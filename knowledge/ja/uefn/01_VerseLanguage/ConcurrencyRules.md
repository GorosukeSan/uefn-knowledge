# 並行処理の規則（race / rush / sync / branch / spawn とキャンセル）

> 要約: 負けた枝が止まらない、保存処理が途中で消える、`return`で思わぬ所から抜けた、というときに読む、並行処理の選び方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 5 の 3556 と節 7 の表はビルドで確認（v43.00））

## つまずきやすいところ

raceとrushはキーワード1つの違いですが、負けた枝の扱いが逆です。また、branchで始めた保存処理は、囲んでいる関数が終わると途中でキャンセルされてしまいます。

中断点の無い長いループは、キャンセルしても最後まで走ります。並行式の枝に書いた`return`が、その枝だけでなく関数全体から戻ることもあります。実装の形は[RaceSyncBranch](RaceSyncBranch.md)にまとめています。

## 規則

### 1. 式ごとの性質

| 式 | 完了の条件 | 他の枝 / タスク | 結果 |
|---|---|---|---|
| `sync` | 全部の枝 | — | 記述順のタプル（完了順ではありません） |
| `race` | 最初の枝 | 実行中の枝はキャンセル、未開始の枝は開始しません | 勝った枝の値（型は共通スーパータイプ） |
| `rush` | 最初の枝 | キャンセルしません（囲む非同期コンテキストが終わるまで走ります） | 最初の枝の値 |
| `branch` | すぐ戻る | 囲む関数のスコープを抜けるとキャンセル | なし |
| `spawn` | すぐ戻る | 生成元より長く生きます | `task(t)` |

### 2. raceの決着

枝は上から順に始まります。ある枝が中断せずに終わると、その場で決着して、後ろの枝は1行も実行されません。決着の時点で実行中だった枝は、次の中断点まで進んでからキャンセルされます。

BPVMでは後ろの枝も最初の中断点まで走っていましたが、今はVerse VMでもBlueprint VMでも開始されません。「全部の枝の冒頭は必ず走る」という前提でコードを書かないようにしてください。

待つはずの関数がすぐ終わって、race全体が一瞬で終わる事故はこれが原因です（対策は[RaceSyncBranch](RaceSyncBranch.md)の1）。

### 3. raceの結果型

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

answer_wait_component<public> := class<final_super>(component):
    # 答える側が Signal する
    AnswerEvent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        Result := WaitValue(AnswerEvent, 10.0)
        if (Answer := Result?):          # 時間内に来たときだけ値を取り出せる
            Print("答え: {Answer}")
        else:
            Print("時間切れ")

    # 戻り値の型 ?int を書くので、両方の枝の値が ?int にそろう
    WaitValue(Source:event(int), Limit:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()   # option{} は失敗コンテキストなので、suspends をその中で呼ばない（3512）
                option{Value}
            block:
                Sleep(Limit)
                false
```

時間切れつきで答えを待つ関数です。片方の枝が`option{V}`、もう片方が`false`を返すと、型を書かない場合は`comparable`まで広がってしまいます。すると`?`で取り出せなくなり、"No overload of operator'?'"になります。戻り値の型は`?t`と書いてあげましょう。

### 4. syncは中断し得る枝が2つ以上必要

中断する可能性がある枝が1つしかないsyncは3538になります。中断しない式を混ぜるのは大丈夫です。

### 5. branchとspawnの生存期間

branchのタスクは、囲んでいる関数を抜けた時点でキャンセルされます。正常に終わっても、失敗しても、上からキャンセルされても同じで、deferだけは実行されます。

そのため、セーブや送信のように最後までやり切りたい処理は`spawn`で始めます。branchをspawnに書き換えると生存期間が変わるので、気を付けてください。

`spawn`は即時関数やコンストラクタ、モジュールの初期化の中にも書けます。ただし、本体は`<suspends>`の呼び出しでないといけません。`<decides>`の関数を直接spawnすると3511と3538になるので、suspendsのラッパーの中で`if`で処理してから、そのラッパーをspawnします。

spawnはsuspendsを、ifの条件は失敗を吸収してくれます。即時関数から非同期処理を始められるのはこのためです。即時の文脈に`Sleep` / `Await` / `race`などを直接書くと3522、`branch`を`<suspends>`関数の本体以外に書くと3530になるはずですが、まだ確認していません。

ちなみに、spawnの本体は、最初の待機まではその場で走ってから呼び出し元に戻ります（[SpawnGenerationGuard](SpawnGenerationGuard.md)の4）。

パラメトリックな（型パラメータを取る）`<suspends>`関数を`spawn`で呼んだときの不具合は、リリースノートによるとv44.00で修正されています（実機では未確認です）。それより前の版では、型を決めた`<suspends>`関数で包んでからspawnする形が考えられますが、まだ確認していません。

branchの本体に`return`や`break`を書くと3556になります。branchは「呼び出し元の寿命に縛られたspawn」として使い、外側の制御の流れには触れないようにしましょう。

### 6. ループの本体にrush / branchを直接書けない

背景で走るタスクが際限なく増えるのを防ぐため、3552になります。中身を`<suspends>`の関数に切り出して、ループからはその関数を呼んでください。

### 7. 並行式の中のreturn / break

ビルドの結果は、枝の種類で分かれます。

| 書き方 | v43.00の結果 |
|---|---|
| `race` / `sync` / `rush`の枝に直接書いた`return` | 通ります |
| `race`が関数の最後の式（raceの値がそのまま戻り値になる形）で、その枝に`return` | 3534の`return must not occur as a subexpression of another return` |
| `sync`の枝で`return`したあとに式がある | 警告2000（到達しないコード） |
| `branch`の中の`return` / `break` | 3556の`return and break are disallowed in branch` |
| `loop`の中の`race`の枝に書いた`break` | 3581の`break is not in a breakable context`（並行式の枝はloopの外扱いです） |

枝に直接書いた`return`は、並行式を放り出して、囲んでいる関数から戻ります。始まっていた枝のdeferは実行され、未開始の枝は飛ばされ、並行式より後ろのコードも実行されません。こちらは実機ではまだ確認していません。

一方、枝から呼んだ関数の中の`return`は、その関数から戻るだけで、並行式はそのまま続きます。

並行式の枝から、loopを抜けることはできません。抜けたい場合は、枝の結果（raceの勝者の値など）を受け取ってから、並行式の外で`break`してください。

枝には`return`や`break`を書かず、結果を受けて外で分岐するのがオススメです。3534や3581を避けられますし、読みやすくもなります。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

ticker_component<public> := class<final_super>(component):
    # 止める側が Signal する
    StopEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        loop:
            Stopped := race:
                block:
                    StopEvent.Await()
                    true
                block:
                    Sleep(1.0)
                    false
            if (Stopped?) then break   # 枝の中ではなく race の外で抜ける
            Print("1 秒経過")
        Print("止まった")
```

loopの中でraceの結果を見て抜ける形です。枝の中ではbreakせず、raceの外で`if (Stopped?)`を確認しています。

### 8. キャンセルは協調的

キャンセルが確認されるのは、中断点（`Sleep`、suspends関数の呼び出し、構造化並行式への出入り、`Await`で待っている間）だけです。中断点の無いforループは、キャンセルされても最後まで走ります。長い処理はループの中に`Sleep(0.0)`を入れてあげましょう。他のタスクに実行を譲る意味もあります。

キャンセルは親から子へ伝わっていきます。キャンセルされた枝でもdeferは実行されます（[DeferCleanup](DeferCleanup.md)）。

`Sleep(0.0)`は次のtickまで待ちます（[FrameTimingAndSleep](FrameTimingAndSleep.md)）。また、`loop`には待機か`break` / `return`が1つは必要で、無いと3579（無限の即時ループ）になるはずです。ここはまだ確認していません。

### 9. 失敗コンテキストとsuspendsは混ぜられない

`<suspends>`と`<decides>`は同じ関数に付けられません（3656）。判定は`<decides>`の関数に切り出して、suspends関数の中で`if (Check[X])`と呼びます。

失敗コンテキストの中では、suspends関数も呼べません。`if (V := AsyncGet()?)`は3512になります。先に`R := AsyncGet()`で受け取ってから、`if (V := R?)`としてください。

### 10. `Err()`はVerseランタイムを止める

`Err("msg")`はただの失敗ではなく、回復できない実行時エラーです。「Halts the Verse runtime」、つまりVerseランタイムをエラーで止めるものです。spawnしたタスクの中で呼んでも、そのタスクだけで済むとは考えないでください。

Book of Verseには「spawnしたタスクだけが終わる」と読める記述もあり、食い違っています（要確認）。実機でどこまで影響するかは、まだ確認していません。どちらでも壊れないように本番では使わない設計にして、使う場合はメッセージで原因を追えるようにしておきましょう（[OutcomeTypes](OutcomeTypes.md)の5）。

## やってしまいがちな書き方

終わらない処理をrushの枝に入れる、必ず終わらせたい処理をbranchで始める、重いforループをraceの枝に入れて「時間切れで止まるはず」と考える。どれも先ほどの規則に引っかかります。

枝の中の`return`で「その枝だけ終わる」と思ってしまうことや、loopの中のraceの枝で`break`してloopを抜けようとすること（3581）にも気を付けてください。

## 確認したこと
- 公式ドキュメントで確認: 節1、節2、節3の型の広がり方、節4、節5の生存期間とspawnの決まり、節6、節8、節9。
- 確認済み（v43.00）: spawnの本体が最初の待機までその場で走ること、`Sleep(0.0)`が次のtickまで待つこと（digestの説明もあります）。
- ビルドで確認（v43.00）: branchの`return` / `break`の3556、節7の表。
- 未検証: 節7の`return`の実行時の意味（公式ドキュメントの記述）。
- 未検証: 節5の3522と3530、節8の3579。
- 節5のパラメトリック関数の修正はv44.00のリリースノートの記載で、症状の詳細は載っていません。実機では未検証です。前の版での回避策も未検証です。
- 節10: 「Halts the Verse runtime」はv43のdigestの宣言です。Book of Verseとの食い違いは要確認で、影響の範囲は未検証です。

## 関連
- [RaceSyncBranch](RaceSyncBranch.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
- [DeferCleanup](DeferCleanup.md)
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [OutcomeTypes](OutcomeTypes.md)
- [CompileErrorCodes](CompileErrorCodes.md)
