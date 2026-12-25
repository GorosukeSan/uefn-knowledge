# BPVM と VerseVM（Verse の 2 つの実行環境の違い）

> 要約: 同じコードなのに速さや結果が違う、という人向けに、BPVMとVerseVMの違いと、どちらでも同じ結果になる書き方を紹介します。
> 対象: UEFN v44.00

## Verseには実行環境が2つあります
UEFNのVerseは、同じコードをBPVMとVerseVMのどちらでも動かせます。BPVMは旧来の実行環境、VerseVMは新しい実行環境です。エディタのセッションは設定で切り替えられて、ライブのセッションはEpic側で切り替わってきました。

ほとんどのコードは同じように動きますが、速さと、一部の細かい動きは違います。どちらのVMの結果かを書かずに記録すると、後で食い違ったときに原因が分からなくなってしまいます。

## 違いと書き方

### 1. それぞれ何で、どちらで動くのか
| | BPVM | VerseVM |
|---|---|---|
| 位置づけ | 旧来の実行環境 | 新しい実行環境。言語機能を足しやすく、ベンチマークで約5倍速いというEpicの説明 |
| エディタのセッション | 「Verse VMを使用」がオフ | 「Verse VMを使用」がオン（42.40から切り替え可能） |
| ライブのセッション | — | 2026-11-20のテストで新VMに切り替え。11-23に一部の島の永続データの不具合で一時的にBPVMへ戻り、11-25のサーバー更新で新VMに復帰（再公開は不要） |

切り替えるときは、ツールバーの「セッションを開始」の右の3点アイコン →「セッション オプション」→「Verse VMを使用」です。次に始めるセッションから効いて、設定はエディタに残ります。

どちらで動いたかは、空のループ1周の`profile`（VerseVM 196 ns、BPVM 440 nsほど）でも見分けられます。

### 2. 違い
| 項目 | BPVM | VerseVM |
|---|---|---|
| 速さ（v44.00の実機の`profile`。→ [Verseの書き方ごとの処理時間](VersePerformancePatterns.md)） | 空ループ440 ns、classの生成9,707 ns、`spawn` 11,191 ns、文字列の比較7,080 ns | 196 ns、881 ns、1,417 ns、507 ns |
| intの範囲（→ [比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)） | 64ビット。あふれると実行時エラー | 任意精度 |
| raceでキャンセルされた処理の、関数スコープの`defer` | 同じ関数に書いた`race`・`sync`・`rush`で待っている間に止められると、実行されない（v44.10）。それ以外は実行される | 実行される。順は、先に終わった処理 → キャンセルされた処理（後に書いたものから） |
| raceで、前に書いた処理が中断せずに終わったときの、後ろの処理の開始（→ [並行処理の規則](ConcurrencyRules.md)） | 開始されない | 開始されない |
| `branch`を書いた関数が、呼び出し元のタスクより先に終わったとき（v44.10。→ [並行処理の規則](ConcurrencyRules.md)の5） | `branch`の処理は関数の終わりで止まる | 呼び出し元のタスクが続く間は動き続ける |
| `race`の中の`Await`が`Signal`で先に終わり、raceを抜けた直後に読んだ、Subscribeした関数の結果（v44.10） | まだ呼ばれていない | 呼ばれた後 |
| `color_alpha{}`のデフォルトの`A`（v44.10） | 0.0 | 1.0 |
| Verseデバッガー（alpha） | 使えない | 使える |
| 永続データ（v44.00） | — | `void`値の永続化がBPVMと互換。mapに新しいキーを足しても保存されないことがあった不具合も修正 |

速さの差は大きくて、空ループで約2倍、classの生成で約11倍です。Verseデバッガーを使いたい場合は、VerseVMにしてあげます。

### 3. どちらでも同じ結果にする書き方
intは64ビットの範囲に収めましょう。上限を`Min`で抑えておくと安心です。

関数の終わりより長く続けたい処理は、`branch`ではなく`spawn`で始めます。`branch`は関数の中だけで並べたい処理に使い、関数の終わりで止まる前提にも、続く前提にも頼らないようにします。

`defer`を書いた関数には、`race`・`sync`・`rush`を直接書かないようにしましょう。別の関数に分けて呼べば、途中で止められても、どちらのVMでも`defer`が実行されます。後片付けをraceの後ろに置く形もあります（[deferによる後片付けの一元化](DeferCleanup.md)、[race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)）。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 占領の処理。中止する側が CancelRequested を Signal する
capture_component<public> := class<final_super>(component):
    CancelRequested<public>:event() = event(){}
    var IsCapturing<private>:logic = false

    OnSimulate<override>()<suspends>:void =
        set IsCapturing = true
        race:
            CancelRequested.Await()
            Capture()
        # 後片付けは race の外に置く。どちらが先に終わっても、ここを通る
        set IsCapturing = false

    Capture()<suspends>:void =
        Sleep(5.0)
        Print("captured")
```
（型チェック済み・v44.10）

中止と占領のどちらが先に終わっても、raceの後ろの`set IsCapturing = false`を必ず通ります。

処理の重さは、遅い方のBPVMの数字で見積もります。classの生成・`spawn`・文字列の比較は、毎フレーム何度もしないようにしましょう。

実機の検証結果には、「v44.00、VerseVM」のように必ずVMを書いてください。「Verse VMを使用」がオンのまま、BPVMの結果として記録してしまうことがあります。速さの比較も、片方のVMだけで結論にしないでください。

## 関連
- [Verseの書き方ごとの処理時間](VersePerformancePatterns.md)
- [比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)
- [deferによる後片付けの一元化](DeferCleanup.md)
- [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)
