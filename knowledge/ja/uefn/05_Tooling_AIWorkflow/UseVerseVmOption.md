# 「Verse VM を使用」の切り替えと、どちらの VM で動いたかの確かめ方

> 要約: 実機で測った結果や挙動が、VerseVMとBPVMのどちらで動いたものか分からなくならないように、切り替え方と見分け方をまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（切り替えと見分け方。エディタのログと処理時間の 2 つが一致）

## はじめに
プレイセッションのVerseは、VerseVMとBPVMのどちらかで実行されます。切り替えは、「セッションを開始」の右の3点メニューにある「セッション オプション」→「Verse VMを使用」（Use Verse VM）です。次に始めるセッションから効きます。

どちらで動いたかを書き残さないと、性能や挙動の結果は再現できません。実機の検証結果には、どちらのVMだったかを必ず書いておきましょう。

## 切り替え方と見分け方

### 1. 切り替え手順
1. セッションを終了します。
2. ツールバーの「セッションを開始」の右の3点アイコンを押します。
3. 「セッション オプション」の「Verse VMを使用」を押して、チェックを変えます。
4. セッションを始めます。

### 2. どちらで動いたかの確かめ方
| 見る所 | VerseVM | BPVM |
|---|---|---|
| エディタのログの、割り当て要求の行（`ObtainTicket - Sending`） | `player.option.newVerseVm=true`が付きます | 付きません |
| `EditorPerProjectUserSettings.ini` | `bUseNewVerseVm=True` | 未確認 |
| 空のループ1周の`profile` | 196 ns | 440 ns |

ログの行には認証情報も含まれているので、そのまま貼らないでください。時間の値は測った環境のものなので、絶対値ではなく差を見ます。

### 3. 設定が残ることに注意
この設定はエディタに残ります。前にオンにしたことを忘れていると、BPVMのつもりでVerseVMの結果を記録してしまいます。

切り替えた直後に、セッションの開始が`match.session_unavailable.402`で続けて失敗することがありました。時間をおくと同じ設定のまま始まったので、設定が原因とは言えません。

Verse Debugger（アルファ版）は、この設定がオンのときだけ使えます。Verse Insightsを使う場合も、この項目があればオンにしてから始めてください（[PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)）。

### 4. v44.10の変更（リリースノートの記載。実機は未確認）
タイミングプロファイラは、Verse VMのサーバーにつないだときにCPUキャプチャを表示します。

また、Verse Insightsがネイティブ呼び出しを正しく追えず、サイズ表示が不正確だった不具合が直っています。v44.00までに取ったサイズの値は、不正確だった可能性があります。

## やりがちな失敗
どちらのVMかを書かずに、性能の測定結果を比べてしまうことです。

## 確認したこと
- 確認済み（v44.00）: 切り替え手順と、どちらで動いたかの見分け方。エディタのログと処理時間の2つが一致しています。
- 公式の情報（v44.00のリリースノートなど）: Verse DebuggerとVerse Insightsの条件。
- 実機は未確認: v44.10の変更。リリースノートの記載です。

## 関連
- [PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)
- 公式ドキュメント: [Verse Insights in UEFN](https://dev.epicgames.com/documentation/fortnite/verse-insights-in-uefn)
