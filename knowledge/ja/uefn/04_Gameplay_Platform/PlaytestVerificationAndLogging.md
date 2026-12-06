# 実機検証とログの取り方

> 要約: 「ビルドが通った」から「ゲーム内で動いた」までの段階の書き分け、ログの書式、実機ログの取得、見えない当たり判定などの原因切り分け。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- BuildAll 0 件はゲーム内で動くことの証明にならない。配置・タグ・設定漏れは検出されない。
- Verse からファイル出力できず、時系列の挙動を外へ持ち出しにくい。
- 失敗系の Print しか無いと、正常系の時系列が取れない。

## 解決策

### 1. 成功の段階を書き分ける（段階の表は [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md) の 3）
- 「BuildAll エラー 0」「診断が空配列」「レベルに配置済み」「実機で確認」「人がレビュー」を区別して記録する。各段階の意味と、新規ファイルがビルド対象に入っているかの確かめ方は上のページを見る。
- 変更作業はソース管理へチェックイン → スクリプト実行 → ログ確認 → 保存 → Validation の順に行う。

### 2. ログの書式
- すべての Print に `[component名]` などの固定プレフィックスを付け、「何が起きたか / 何が足りないか」を書く。前提不足（component 無し、デバイス未設定、子 entity 不足）を黙って失敗させない。
- 失敗ログは対象ごとに 1 回だけ出す（ループで連打しない）。
- 調査時は時点を分けて値を出す（例: テレポート到着直後・0.5・1・2・5 秒後の entity 位置とキャラ位置、Volume 内判定）。entity とキャラ本体の位置が乖離するケースはこれで見つかった。判定オフセットなどの調整値もログの平均から決める。

### 3. 実機ログの取得
- MCP のセッション系ツールでゲーム内ログを取る。Verse の Print は `SessionToolset.GetVerseOutput` で読め、`cursor` / `runId` を渡すと新しい分だけ読める（片側だけ確認（v43.00 実機））。`GetClientLogEntries` は component 名の正規表現で絞る。セッションが Disconnected の間は取れない。
- v43.00 では MCP の `StartSession` でプレイセッションを起動し、ゲーム内検証に使えた。起動は「Request timed out」を返しても続き、約 2 分でゲームが自動で始まる（片側だけ確認（v43.00 実機））。手順と注意は [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md) の「プレイセッション」。v42 系では、MCP からのセッション開始は play mode でないと止まり、ゲーム内検証に使えなかった記録がある。

### 4. 見えない当たり判定の犯人探し
- 全 entity の Collidable を走査し、キャラのカプセルを格子状の点から掃引して当たる高さを特定する。使われなくなった古い仕組みが残っていた。エディタのレイは Collidable を切っても当たることがある。

### 5. ログを外へ出せないときの回収
- 位置・向きなどを量子化して短い文字列（チェックサム付き）に詰め、画面に表示してスクリーンショットから復元する方法がある（未検証: 案）。

### 6. MCP で実機を動かす検証は「位置で起こす」（片側だけ確認（v43.10 実機））
- 区画への入場などは、入口の Volume へテレポートして起こす。MCP から機能の内部関数を直接呼ぶのは、位置では起こせない操作（準備完了の合図、途中参加など、キー入力の代わり）に限る。内部関数を直接呼んだ経路では、通常は起きない状態（機能 B の最中も会話画面が出たまま）が観測された。
- 命令の受け口が 1 件ずつ処理する作りなら、並列に送らない。
- 検証スクリプトが NG を出したら、コードを直す前に「仕様が変わってスクリプトの期待が古い」可能性を確かめる（ログで今の作りを読む）。新しいセッションでは前提のアイテムを持っていないなど、事前の準備も確かめる。
- 反映のあとは、新しいコードが動いていることを（新しい Print などで）確かめてから検証を流す（[05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md) のプレイセッション）。

### 7. 公開前の非公開版（プライベートバージョン）のサーバーの実行時エラーは、手元のエディタでは読めない（未検証: 管理画面側での確認は未実施）
- エディタのログ（`Verse Runtime Errors`）や `SessionToolset.GetVerseOutput` で見えるのは、UEFN のセッションのものだけ。非公開版（公開前のバージョン）の Print や実行時エラーは、このエディタからは見えない。
- 切り分けは「同じサーバーで正常な人がいたか（個別の状態の破損か、Verse 全体の停止か）」「公開版・非公開版・UEFN のセッションのどれか」で行う。
- 「UI が出ない」の切り分け軸（未検証）: 文字（Verse から書く欄）が空で画像（UMG の既定）だけ残る見え方は、Verse が止まっている見立てと合う。ただし止まるならそのサーバーの全員が影響を受けるので、他に正常な人がいれば弱い。個別に壊れる場合は、プレイヤー別の状態を持つ UI の管理側に古い状態が残る経路を疑う（入力モードが `All` の画面を `player_ui` に 2 つ足すと、先のものが押し出される）。ある機能が 0.5 秒ごとに画面の有無を見て閉じる作りだと、症状は「画面を開けない」と同じに見える。
- 「動かない人が特定のアイテムを持っている」という手がかりは、テスト購入歴のあるアカウントを意味しうる（→ [EntitlementsAndOffers](EntitlementsAndOffers.md) の 9）。
- Verse 全体が止まる要因は、スクリプトで機械的に洗える: (1) `Sleep` / `Await` も `break` / `return` も無い `loop`、(2) 抜け道だけで回る `loop`、(3) 止まる処理が `if` の片方の枝にしか無い `loop`、(4) 関数の自己再帰、(5) シーン event を「受けて送る」関係の循環、(6) `Subscribe` の即時呼び出し。あるプロジェクトでは、必ず止まらなくなる箇所は 0 件で、上限の無い掃き出しのループなど弱い箇所だけ見つかった（実際の原因ではなかった）。
- 完了イベントを待つ側があるのに、中断・撃破・強制移動で UI が消えると完了イベントが送られず、待つ側が永久に止まる、という型もある。イベントを待つコードは、閉じる以外の終了経路でも通知が出るか、タイムアウトがあるかをレビューで確かめる。

### 8. セッション操作の実測値（v42.40・v43.00 で観測。片側だけ確認）
- `StartSession` は完了まで応答しないので、別スレッドで投げて、`GetSessionStatus` / `GetGameState` とエディタのログで進行を追う。`session=Connected` は 2 回現れる（ビーコンの接続直後、クライアントの参加時）ので、クライアントが参加した目印は `game=Running`。`StartGame` は不要。ゲーム内の Print はエディタログの `LogVerse` に出る（`GetClientLogEntries` は「クライアントのログが無い」と返す）。
- `PushChanges(bVerseOnly=true)` は 22〜24 秒で反映し、シミュレーションが再起動する（`OnBeginSimulation` が再び走る）。`StartSession` は未保存のパッケージを自動保存する。`StopGame` は「使えない」と返すことが多く、`StopSession` で切断する。クライアントが 5 分接続しないと、サーバーは終了する（初回のダウンロードが長いと起きる）。
- v43.00 で toolset 名が `ValkyrieFortniteToolset.SessionToolset` / `VerseToolset.VerseToolset` に変わった（呼び出しは `toolset_name` と `tool_name` を分ける）。
- Verse だけの反映は、全体の反映の直後に 1 回しか通らないことがある（2 回目は「Refresh command is not currently available」）。component を足したときは全体の反映が要る。push が使えないときや、処理中のエディタに拒否されたときは、全体の反映（アセット込み、4〜5 分）に切り替える。
- セッションの開始前に、前回の MCP の命令が受け箱に残っていないか確認する（残っていると、受け箱のパッケージが勝手に保存される、古い命令が再実行される）。

### 9. コード読みで決まらない不具合は「機能を段階的に削った変種」を並べて切り分ける（片側だけ確認（v43.10 実機。ユーザーが順に試した））
- 2 セッションかけてもコード読みで原因が決まらなかった入力の不具合を、機能を段階的に削った 5 つの変種（アイテムならレアリティ別）を全部最初から配り、ユーザーが順に試す方式で収束させた。仮説が結果表と食い違うたびに棄却でき、「装備しただけで壊れる」という決定的な観察に届いた（→ [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 7）。
- 壊れた状態がセッション中に戻らない不具合は、試すたびに新しいセッションにし、壊れない見込みの変種から先に試す（このときは機能が全部入った版。機能を削った版を先に試すと、そこで壊れて残りが試せなくなった）。
- 試験用の変更は巻き戻す前提で別に持ち、残す修正だけを外部に記録してから戻す（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md) の 7）。効かなかった試しは変更履歴に 1 行だけ残し、再試行を防ぐ。
- **試験用のアイテムは、ラウンド開始の後に配る**（片側だけ確認（ログの時刻順））。島への参加直後に配ったら、付与は成功していたのにラウンド開始（約 2 秒後）の持ち物の全削除（`RemoveAllCustomItems`）と復元で消えていた。ラウンド開始後に配り、ラウンド前の待機中だけ 2 秒ごとに足りない分を配り直した。「渡されない」はまずログの時刻で付与の成否を確かめる。

## アンチパターン
- 「ビルドが通ったので完了」と報告する。
- プレフィックス無しの Print を散らす。

## 関連
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
