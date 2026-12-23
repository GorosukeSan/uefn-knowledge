# UEFN MCP の接続と呼び出しの安全則

> 要約: MCPでUEFNを操作していて「繋がらない」「タイムアウトした」「急に応答しなくなった」となったときのために、接続設定と最小クライアント、安全に呼び出す決まりをまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（公式ドキュメントの接続手順の節は実機では見ていない。入口のツール・`call_tool` は v44.00 の MCP 実行で確認。セッションの挙動の表は v43.x の実測で、v44.00 では測り直していない）

## 最初に知っておきたいこと

MCPサーバーは、UEFNエディタのゲームスレッド（メインスレッド）で応答します。そのため、ツールを並列で投げると衝突したりハングしたりします。呼び出しは1つずつ順番に送りましょう。

また、ツールによっては失敗を例外ではなく戻り値で返します。`isError`や`returnValue`のfalseを見ていないと、失敗したことに気付けません。さらに、何かを消したり置き換えたりするツールは、Undoできる保証がありません。

素のUE向けのMCP手順（C++ LiveCoding、PIE、`.uproject`編集）は、UEFNではそのまま使えないので読み替えが必要です。

## 接続設定

エンドポイントは`http://127.0.0.1:8000/mcp`です。HTTPのMCPで、UEFNを起動している間だけ使えます。「繋がらない」というときは、まずUEFNが起動しているかを見てみましょう。

v43.00から、MCPとPythonの設定はエディタ設定にあります。プロジェクトごとに`.uefnproject`で有効化する必要はありません。`.uproject`やiniの編集も不要です。

`.mcp.json`はFortniteのインストール先に最初からあるので、自分で作る必要はありません。ただし、次の節の公式の手順は画面のボタンで作る形なので、ここは要確認です。起動時に既定でMCPサーバーが立ち上がるかどうかは、v43以降で変わった可能性があり、まだ確認していません。

Claude側のMCP接続が切れて、サーバー一覧から消えてしまうことがあります。その場合は、下の「最小クライアント」のような自作の小さなクライアントで、`http://127.0.0.1:8000/mcp`を直接呼べます。`build` / `call <toolset> <tool> <json>` / `py <file>`のようなサブコマンドを用意しておくと便利です。

私が見た範囲では、エディタが起動していればMCPサーバーは立っていて、ログには`Starting MCP server on port 8000`と出ます。

v44.00では、エディタ内のUnreal Assistantから外部のAIエージェントを動かせます（手順と制約はまだ確認していません）。ツールの一覧には、自分のAPIキーでプロバイダを足す`BYOKGenericProvider.BYOKAuthoringLibrary`（ListProviders / Install / Testなど）があります。`AIAssistantEditor.AIAssistantToolset`（GetProjectContext / GetDockedContext）もあります。

外からMCPに繋ぐ形と、エディタの中でエージェントを動かす形のどちらを使うかは、作業ごとに決めましょう。

ちなみに、Git Bashからパスを渡すと`/Proj/...`がWindowsのパスに書き換えられるので、`MSYS_NO_PATHCONV=1`を付けます。

## 公式ドキュメントの接続手順と外部エージェント

設定の場所はEdit > Editor Preferences > Agentic Workflows > Model Context Protocolです。サーバーの状態、**Start Server**、**Server Port Number**、使うAIの選択、**Generate Client Config**が並んでいます。

Generate Client Configを押すと、`.../Fortnite/FortniteGame`に`.mcp.json`が作られます。AIのCLIやアプリは、その`.mcp.json`があるフォルダから起動してください。上の「最初からある」という話とは食い違っている（要確認）ので、ファイルがあるかを見て、無ければボタンを押すようにすれば大丈夫です。

既定のポート8000がほかのサービスとぶつかるときは、同じ画面でポートを変えます。ドキュメントには「サーバーの起動・停止はエディタを閉じて開き直す」とも書かれていますが、同じ画面にStart Serverボタンもあります。どちらが正しいかはまだ確認していません。

### 認証がないことに注意

このMCPサーバーには**認証がありません**（公式の既知の問題です）。同じPCのどのプロセスも、`localhost` / `127.0.0.1` / `[::1]`で配信されたブラウザのページも、エディタのツールを呼べてしまいます。信用できないページを開いたままMCPを立てないでください。

ほかの既知の問題もあります（v44.10時点）。Python系のツールセットはXYZ（エンジンの座標）なので、UEFNのLUFとの変換をAIに任せると間違いが増えます。MCPのツール呼び出しで、エディタが引っかかったり固まったりすることもあります。

なお、UEFNのプレイはPIEではなくPlay-in-Client（PIC）です。

### Unreal Assistantのパネルで動かす

**外部のAIエージェントは、Unreal Assistantのパネルでも動かせます**（Window > Unreal Assistant、または状態バーのAssistant）。UEFNがAgent Client Protocol（ACP）でローカルのプログラムとして起動し、エディタ自身のMCPサーバーにつないでくれます。

設定はEditor Preferences > General > Unreal Assistant > External Agentです。エージェントを選んでUse External Agentをオンにすると、承認の確認が出ます。承認はユーザー・プロジェクト・コマンドラインごとに保存されて、Don't Allowを選ぶとUnreal Assistantのサービスのままになります。

選べるのは、Claude Code（`claude-agent-acp`）、Codex（`codex-acp`）、Cursor（`agent acp`）、OpenCode（`opencode acp`）、Custom（自分のコマンドと引数）です。npmのアダプターはACPプロジェクトの配布物で、Epicのものではありません。ローカルモデルはEpicも試していません。チャット履歴はエージェントごとに別です。

必要なのは、次の3つです。

- MCPサーバーが動いていること
- Node.js（npmのアダプターを使うとき）
- アダプターのインストールと、エージェントのログイン（どちらもエディタを動かすOSのアカウントで）

インストールしたら、エディタを再起動してPATHを読ませます。macOSの場合は、ターミナルからエディタを起動してください。

Customの欄には、資格情報を書かないでください。パネルとエディタのログに表示されてしまいます。秘密の情報は、環境変数かエージェント自身の設定ファイルで渡します。

Windowsでは、npmの入れ先（`npm config get prefix`、既定は`%APPDATA%\npm`）がPATHに無いと見つけてもらえません。Customに`.cmd`のフルパスを書くか（`%APPDATA%`は展開されません）、PATHに足してから、ランチャーをトレイからも終了して起動し直してください。

「30秒答えない」と出たら、指定したコマンドがACPアダプターかを確かめます。終了コードしか出ないときは、コンソールで`Log LogAIAssistant Verbose`にしてOutput Logを見ます。パネルが見えない、編集が反映されて見えないというときは、MCPサーバーが動いているかを疑いましょう。ちなみに、入力欄のEnterは改行で、送信は矢印ボタンです。

## 素のUE手順の読み替え

UEでおなじみの操作は、UEFNだと次のように置き換わります。

| 素のUE | UEFN |
|---|---|
| C++ LiveCoding / 再ビルド | `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`。診断の配列にErrorが無ければ成功です（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)の0） |
| PIE | `SessionToolset`（`StartSession` / `GetGameState` / `GetSessionStatus`、反映は`PushChanges(bVerseOnly=false)`）。下の「プレイセッション」で説明します |
| AgentSkillToolset | 登録されています（`ListSkills` / `GetSkills` / `CreateSkill` / `UpdateSkill`。v43.00で確認、v44.00の一覧にもあります）。v44.00では`CanvasToolset`などの説明文が、手順のスキルをこのツールで読んでから使うよう求めます。MCPサーバーのinstructionsの中身は確かめていません |
| PIEの入力 | `InputToolset.ApplyInput`（v44.00。キーやEnhanced Inputのアクションを押す・押し続ける）。説明文には別プロセスのクライアントには届かないとありますが、v44.00ではUEFNのプレイセッションのクライアントに届きました → [McpCapabilityMatrix](McpCapabilityMatrix.md) |
| プロジェクトを開く・作る | `ValkyrieEditor.ValkyrieProjectManager`（v44.00）。説明文では確認ダイアログを出さずに進むので、人が作業中のエディタでは呼ばないでください |
| `.uproject` / ini / `.mcp.json`の生成 | 不要 |

## プレイセッションをMCPで回す

MCPだけでプレイセッションを起動して、Verseのログで実行時の挙動を確かめられます。ツールセットは、v44.00でも`ValkyrieFortniteToolset.SessionToolset`です。StartSession / StopSession / PushChanges / StartGame / StopGame / GetVerseOutput / GetSessionStatus / GetGameState / GetClientLogEntriesが使えます。v44.00ではListClientsも加わっています。

下の表の挙動はv43.xで測ったもので、v44.00では測り直していません。

| 操作 | 実際の挙動 | 扱い方 |
|---|---|---|
| `StartSession` | MCPの応答時間内に終わらず「Request timed out」を返しますが、起動は続いています。起動からゲーム開始まで約2分です（クック込み）。**未保存のマップも保存されます**（v43.00のエディタで、umapの更新時刻を見て確認） | タイムアウトを失敗とみなさず、`GetSessionStatus`を数十秒おきに見ます（UpdatingContent → Connected）。エディタログの`Complete Activity: LoadingNewContent`でも完了が分かります。保存したくない実験物がレベルにあるときは起動しないでください |
| ゲームの開始 | 起動するとゲームも自動で始まります（`GetGameState` = Running）。`StartGame`は「startable stateではない」を返します | `StartGame`は呼びません |
| `PushChanges(bVerseOnly=true)` | 「Refresh command is not currently available」で使えませんでした | `bVerseOnly=false`を使います。こちらもタイムアウト表示のあと完了して、ゲームが自動で再開しました |
| 試合の進行中の`PushChanges(bVerseOnly=false)` | 「Timed out attempting to stop game before pushing!」で失敗したことがあります。失敗の途中でラウンドが**古いコードのまま**再開して、自動の確認用コードがもう一度走り、直後にセッションが切れました | 失敗したら、その後の出力は古いコードのものとして捨て、`StopSession` → `StartSession`で起動し直します（約2分） |
| `StopGame` | タイムアウト表示になることがあります。2回目の`StopGame`のあと、サーバーとの接続が切れてReconnectingのまま戻らなかったことがあります | 戻らなければ`StopSession` → `StartSession`で起動し直します。起動し直しがビーコン接続のタイムアウトで失敗したら、もう一度`StartSession`します |
| `GetVerseOutput` | Verseの`Print`を読めます。`cursor` / `runId`を渡すと、前回より新しい分だけ読めます | Printに固定の接頭辞（例`[R07]`）を付けて、正規表現で絞ります。起動の完了待ちにも使えます |
| `SceneCaptureToolset.CaptureGameViewport` | `client_id`を渡すと、Fortniteクライアントの画面がPNGで返ります | `SessionToolset.ListClients`のclient idを渡します（v43.xは`BeaconClientsToolset.ListClients`。[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)） |
| `FortPlayerToolset.GetLocalPlayerState` | `client_id`が必要です。渡さないと「No game viewport world」になります | `SessionToolset.ListClients`のclient idを`client_id`に渡します |

ラウンドを起動し直した直後は注意が必要です。直後にspawnした野生動物にAI（Agent）が付かないことがあったので、再開直後の結果は信用しないようにしましょう。

### タイムアウトは失敗とは限らない

StartSession、PushChanges、StopGameのような長い操作は、「タイムアウト ＝ 失敗」ではありません。必ず状態を問い合わせてから、次の操作に進んでください。状態を見ずに同じ操作を重ねて呼ばないようにします。

エディタログ（`<UEFN の Saved>/Logs/UnrealEditorFortnite.log`）を見て待つ場合は、操作の前に`Complete Activity: LoadingNewContent`の件数を数えておきます。件数が増えたら完了です。失敗は`Channel State: .*失敗`（日本語エディタの表記）や「ビーコンに接続できませんでした」の行で分かるので、同じループで見て抜けます。

待つのはバックグラウンドのシェルループ（5秒おき程度）に任せて、MCPは連打しないでください。

  ```bash
  f="<UEFN の Saved>/Logs/UnrealEditorFortnite.log"; n=$(grep -c "Complete Activity: LoadingNewContent" "$f")
  for i in $(seq 1 100); do m=$(grep -c "Complete Activity: LoadingNewContent" "$f")
    [ "$m" -gt "$n" ] && break; grep -q "Channel State: .*失敗" "$f" && break; sleep 5; done
  ```

ログの目印で待つ方法もあります。確認用コードの最初のPrint（例`[P01]`）を目印にして、`GetVerseOutput`を数十秒おきに呼び、その行が出たら起動完了とみなします。これならStartSessionのタイムアウトを気にせず、エディタログを見ずにMCPだけで待てます。前の実行の行と混ざらないように、起動前に読んだ`cursor`以降だけを見てください。

再接続（Reconnecting）が5分たっても終わらないときは、`StopSession` → `StartSession`で起動し直します。

### 実行時の挙動の確かめ方

確かめたい項目ごとに、小さな関数を書いておきます。それをセッション開始時に順番に実行してログに出すcomponentを、ゾーンと関係ないentityに1つ付けてあげましょう。結果は`GetVerseOutput`で読みます。人の操作が要らないので、同じ条件で何度でも繰り返せます。

プレイヤーを動かしたいときは、`TeleportTo`などVerseで行います。v43.xでは、Fortniteクライアントへの合成キーボード入力は届きませんでした（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。

v44.00では、`InputToolset.ApplyInput`にclient_idを付けると、移動・ジャンプ・しゃがみ・ホットバーの選択ができます（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。視点は回せないので、向きはVerseの`TeleportTo`で決めます。Escapeは送らないでください。開いたメニューをApplyInputでは閉じられず、そのあとの入力が効かなくなります。

### 反映でつまずきやすいところ

ここからは、Verseファイルが数百あるような大きめのプロジェクトで、v43.00からv43.10の実機で見た挙動です。

`PushChanges(bVerseOnly=true)`は、全体の反映の直後に1回ほど通るだけで、以後は「The Refresh command is not currently available.」と断られることが多いです。これに気付かず、**古いコードのまま検証していた**ことがありました。

そのため、確認スクリプトは「Verseだけの反映を試す → 断られたら全体の反映」という流れにします。反映したあとは、新しいPrintのような新しいコードの印が出るのを見てから検証しましょう。

`bVerseOnly=false`は3〜5分かかり、MCPは「Request timed out」を返しますが、裏では最後まで進みます。待つ間はバックグラウンドのスクリプトでセッションの状態を見張って、ほかの作業を進めると良いです。反映後にゲームが始まっていなければ`StartGame`を呼びます（接続前は「not in a startable state」になります）。

反映を始めたあとに変えたもの（島の設定など）は、そのセッションには入りません。反映の途中でBuildAllすると送っている中身とぶつかるので、完了を待ってください。もう一度反映しても、エディタ側で取り消されることがあります（ログは`Failed: canceled by user`）。この場合、新しい変更は送られていません。

ほかにも、次のようなことがありました。

- 「ゲームを停止中」が約10分続いて停止がタイムアウトし、もう一度反映すると通りました。長い起動が13分待ってDisconnectedで終わることもあるので、ログを見て起動し直してください。
- BuildAllは、セッション中のMCP（ライブ編集）の経路を切りました（v43.x。当時は`VerseToolset.BuildAll`）。ゲーム内で確認するには反映が必要です。
- エディタを再起動するとログファイル名が変わります（末尾に`_2`など）。ログを見張るスクリプトは、最新のファイルを選ぶようにします。
- セッションが切れていると、`PushChanges`は「No connected session to push to」で失敗します。`StartSession`からやり直してください。
- `bVerseOnly=true`は通っても「Verseのホット リロードに失敗」になることがあります。そのときは全体の反映か、セッションの立て直しに切り替えます。
- `GetVerseOutput`には、前の日の別のプロジェクトの出力も残っていました。必ず`runId`と`cursor`で今回の分だけを読んでください。
- 検証に失敗した直後にMCPが落ち、クライアント側の再接続でも戻らなかったのに、少し後に戻ったことがあります。すぐに作業を投げ直さず、エディタのダイアログ（呼び出しの安全則7）とログを見ましょう。

起動や反映の完了は、スクリプトで待ち合わせると安定しました。ゲーム側に問い合わせる自作の受け口（MCP用のcomponentのツール）が答えるまで、10秒おきに最大10分ほど待つ形です。クックの成否は、`LogsToolset.GetLogEntries`を`LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error`で絞って見ます。v44.10では`Engine.LogSubsystem.GetLogEntries`に移っています（[04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1）。

セッション系の`toolset_name`は`ValkyrieFortniteToolset.SessionToolset`です。

### セッション操作の実測値

こちらはv42.40とv43.00で測ったもので、v43.10以降では確認していません。

`StartSession`は完了まで応答しないので別スレッドで投げて、`GetSessionStatus` / `GetGameState`とエディタログで進み具合を追います。`session=Connected`はビーコン接続直後とクライアント参加時の2回現れるので、クライアントが参加した目印は`game=Running`です（`StartGame`は不要です）。

`PushChanges(bVerseOnly=true)`は22〜24秒で反映して、シミュレーションが再起動します（`OnBeginSimulation`がもう一度走ります）。`StopGame`は`not currently available`を返すことが多いので、`StopSession`で切断します。

クライアントが5分接続しないと、サーバーは終了します（初回のダウンロードが長いと起きます）。ゲーム内の`Print`はエディタログの`LogVerse`に出ます（`GetClientLogEntries`は`No client log was found`になります）。

ゲーム内のVerseをMCPで操作する受け箱方式や、ライブ編集の経路が止まる件、非公開版のログがエディタから見えない件は[McpInboxForRunningSession](McpInboxForRunningSession.md)にまとめています。MCPの読み書きの癖（`GetProperties`、`_Override`、死んだバインディング）は[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)を見てください。

## 実行時の確認を自動で判定する

v43.00の実機で使った方法です。Verse側は、結果をJSONの1行として出します。例は`[J] {"id":"R07","ok":true,"detail":"…","expected_v4300":"…","epoch":…,"clock":…,"sim":…}`のような形です。

v43.00のVerseには、JSONを書き出す関数がありません。`/UnrealEngine.com/JSON`にあるのは`Parse`と`value.As*`だけなので、文字列で組み立てます。`"`と`\`はエスケープして、出す前に`Parse[]` → `AsObject[]` → `["id"].AsString[]`で読み直して自己チェックします。floatの補間（`{F}`）は、そのままJSONの数値になります。

`ok`には「前に確認したバージョンの観測値と同じか」を入れておくと、次のバージョンで挙動が変わったときにfalseになって気付けます。最後に`id="DONE"`を出します。

時刻は、`GetSecondsSinceEpoch()`と`SecondsSinceEpochClock.GetSeconds()`が同じ値です（UTCのUnix時刻）。同じトランザクションの中では値が変わらず、Sleepを挟むと進みます。ホストの`time.time()`との差は約0.5秒（ログ転送の遅れ込み）なので、ホスト側のログと突き合わせる基準に使えます。

ホスト側では、エディタのPythonで`GetVerseOutput`を最後まで読みます（`cursor` / `runId`、`bHasMore`）。次に`[J]`を`json.loads`して、最後のDONEまでの1回分を集計し、JSONとMarkdownのレポートを書きます。集計は、`run()`を呼ぶと`failed`を返すような自作スクリプトにしておきましょう。

全体の流れは次の通りです。

1. `StartSession`
2. ログの`LoadingNewContent`完了を待ちます
3. 数秒待って、DONEが出るのを待ちます
4. 集計スクリプトを実行します
5. `failed`を見ます

### ライブ編集で値を送る

セッション中にエディタで変えたものが、送り直しなしでゲームに届くかも調べました。MCPで書いてから、受け手のPrintが`GetVerseOutput`に出るまでを測った結果です（v43.00）。

| 変えたもの（MCP） | 送り直しなしで届くか | MCP → Printが見えるまで |
|---|---|---|
| componentの`@editable`（int / float / logic / enum / string / vector3 / `[]int` / `?entity`。`var`でなくても可）。v43.xの`SetComponentProperty`で確認。v44.00では`ObjectToolset.SetProperties`が相当すると考えられますが、届き方はまだ確認していません | **届く** | 0.085〜0.16秒 |
| 文字列の`@editable`（長さを変えて確認） | 届く。中身も長さもそのまま | 100文字0.08 / 1万0.16 / 10万0.52 / 100万10.2秒 |
| entityの位置・スケール（`SetEntityTransform`） | 届く。**doubleのまま一致**（2^52+1、1+2^-52、9.2e18まで） | 0.10〜0.16秒 |
| entityの回転 | 届く（約1e-14〜1e-12度ずれるので、数値を載せる用途には不向き） | 同上 |
| meshのVisible / Collidable / Enabled、既存のcomponentを外す | 届く | 0.09〜0.32秒 |
| entityを足す・消す・親を変える、componentを足す（Verseのcomponentを含む） | **届かない**。`PushChanges(bVerseOnly=false)`（約90秒）が必要 | — |
| Verseのコードの変更 | `PushChanges(bVerseOnly=true)`で反映（約28秒で新しいコードが動く。ライブ編集で変えた値は残る。エディタにleaked objectsの警告） | — |

速く書き続けると途中の値は飛びますが、最後の値は必ず届きます（サーバーは1秒に30フレームなので、1秒に約30回までです）。

つまり、位置を詰める、値を試す、命令を送るといった作業はライブ編集で回せます。PushChangesが必要なのは、entityやcomponentの追加とVerseの変更だけです。

ただし、以前に「`@editable`の値は届かず、エディタ側だけ変わる」という観察もありました。同じv43.00でも別の機会には届いていて、何が違ったのか（手順やcomponentの種類）はまだ確認していません。

### ゲームへ命令を送る

MCPからセッション中のゲームへ命令を送りたいときは、文字列の`@editable`を受け箱にします。「まだ返事の無い命令の列」をJSONで書くと、受け手のVerseが処理して返事をPrintします。

1件ずつだと往復は平均0.12秒（約7件/秒）で、まとめて書くと300件が0.55秒、1000件が2.8秒でした（誤りは0です）。二進法（N個の子のスケール0/1）でも届きますが、文字列より桁違いに遅いです（約74 bit/秒）。

受け手は、実行時エラーで止まらない書き方にしてください。大きなfloatを`Floor[]`でintにすると、失敗ではなく実行時エラー`ErrRuntime_IntegerBoundsExceeded`になって、OnSimulateが止まります。先に範囲を確かめましょう。

## 最小クライアント（JSON-RPC over HTTP）

MCPの入口になるツールは、`list_toolsets` / `describe_toolsets`（名前の配列と`include_schemas`）/ `describe_tools` / `call_tool`です。v43.xにあった`describe_toolset`（単数）は、v44.00にはありません（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

`initialize`の応答ヘッダ`Mcp-Session-Id`を、以後のリクエストに付けます。あわせて`Accept: application/json, text/event-stream`を指定します。

Toolsetのツールは、`tools/call`の`name:"call_tool"`に`{toolset_name, tool_name, arguments}`を包んで呼びます。`toolset_name`は登録名の完全形で渡してください。v44.00の例だと、`EntityEditor.SceneGraphEditorSubsystem`、`EditorToolset.ObjectToolset`、`SolarisEditor.VerseSourceEditorSubsystem`、`ValkyrieFortniteToolset.SessionToolset`です。このページで略して書いた名前は、`list_toolsets`かスキーマ記録で完全名を確かめてください。

逆に、`tool_name`は`CreateMaterial`や`BuildAll`のような短い名前だけです。`EditorToolset.MaterialToolset.CreateMaterial`、`MaterialToolset.CreateMaterial`、`VerseToolset.BuildAll`のように結合して渡すと、`Tool '…' not found`になります。キー名も`toolset_name`で、`toolset`では通りませんでした。

  ```json
  {"toolset_name": "EditorToolset.MaterialToolset", "tool_name": "CreateMaterial",
   "arguments": {"folderPath": "/<Proj>/<フォルダ>", "assetName": "M_Test"}}
  ```

Pythonを渡すツール（`PythonScriptingTools.execute_python`）の引数は`{"script": {"language": "Python", "content": "…"}}`です。`code`キーだと失敗します。v44.00では最後の式の値が結果に入り、`print`はOutput Logに出ます（[UefnPythonBasics](UefnPythonBasics.md)）。

結果は`content[].text`のJSONで、さらにその中が`{"returnValue": ...}`になっています。値がJSON文字列のこともあるので、二段でほどきます。`isError`は必ず見てください。

```python
import json, urllib.request

def call_tool(session_id, n, toolset, tool, args):
    body = {"jsonrpc": "2.0", "id": n, "method": "tools/call",
            "params": {"name": "call_tool", "arguments": {
                "toolset_name": toolset, "tool_name": tool, "arguments": args}}}
    req = urllib.request.Request("http://127.0.0.1:8000/mcp", json.dumps(body).encode(),
        {"Content-Type": "application/json",
         "Accept": "application/json, text/event-stream",
         "Mcp-Session-Id": session_id})
    res = json.loads(urllib.request.urlopen(req).read())["result"]
    if res.get("isError"):
        raise RuntimeError(res)
    v = json.loads(res["content"][0]["text"]).get("returnValue")
    return json.loads(v) if isinstance(v, str) and v[:1] in "[{" else v
```

## 呼び出しの安全則

1. **直列に呼びます**。並列呼び出しはしないでください。
2. **戻り値を必ず確認**します（`isError`、`returnValue`がfalseや空）。
3. **消す・置き換える操作の前に退避**します。`VerseSourceEditorSubsystem.WriteFile / Replace / Delete / Move`、`SceneGraphEditorSubsystem.DeleteEntity / RemoveComponent / ReplaceEntity / ApplyPrefabEdits`、`AssetToolset.Delete`はUndoの保証がありません。`ValkyrieProjectManager.CloseProject`は、未保存の変更を保存せずに閉じます（説明文より）。先にリビジョン管理へコミットするか、対象をバックアップしてください。
4. **タイムアウトは失敗とは限りません**。StartSession / PushChanges / StopGameは「Request timed out」を返しても処理が続くので、状態を問い合わせてから次へ進みます。
5. **ハングしたら**、ビルド中・レベルロード中・セッション更新中・モーダルダイアログ表示中を疑いましょう。チェックアウト確認や削除確認のダイアログが出ている間は、MCP全体が応答しません。待つか、人にダイアログを閉じてもらってから再試行します。
6. **書いたら読み戻します**（[McpWriteVerification](McpWriteVerification.md)）。
7. **ダイアログで止まったら**、下の見分け方と閉じ方を使います。

### ダイアログの見分け方と閉じ方

MCPが急にタイムアウトしてunavailableになったら、まずダイアログを疑ってください。実際にあったのは、「編集できないアセット」（最新リビジョンに同期していない）、検証の失敗、起動時の「Verseのビルドエラー」です。ビルドエラーの画面が開いている間はMCPがつながらないので、人に「再構築と検証」を押してもらいます。

エディタのプロセスの可視ウィンドウをタイトルで列挙すると（PowerShellから`EnumWindows` / `GetWindowText`）、モーダルダイアログがタイトルとして見えます。原因は、エディタログの末尾の`SourceControl: Error: … はチェックアウトされています`と`Undo …`のような行で分かります。

**ダイアログを閉じるのは人です**。AIが閉じる（`WM_CLOSE`を送るなど）のは、ユーザーが認めたときだけにします。認められていなければ、ダイアログのタイトルとログ末尾の原因を添えて知らせ、閉じてもらいます。実行時エラーの「An unrecoverable Verse runtime error occurred!」でMCPが止まったときも同じです。

許可がある場合は、そのウィンドウへ`WM_CLOSE`（`PostMessage(h, 0x0010, 0, 0)`）を送ると閉じて、MCPが戻ります。これはキャンセル扱いで、取り消された変更は戻りません。デスクトップ操作の自動化ツールはエディタをアプリ名で見つけられないことがあるので、Win32で閉じる方法を控えておくと安心です。

人に閉じてもらうときは、ダイアログの文と途中までの作業（外したまま付けていないcomponentなど）を表にして送り、閉じてもらってから再開します。エディタのボタンは、バックグラウンドのクリック（ウィンドウへのメッセージ送信）では反応せず、本物のカーソル操作が必要なことがありました。

## やらないこと

- 複数のツールを並列で投げる。
- StartSessionなどのタイムアウトを失敗とみなして、同じ操作を重ねて呼ぶ。
- UEFN内のPython（メインスレッド）から、MCPのHTTPを同期で呼ぶ。デッドロックします（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。`execute_python`の中からほかのツールを呼ぶなら、`call_tool`をawaitしてください（v44.00の説明文。v43.xでは`toolset_registry.execute_tool`のawaitでデッドロックしないことを確認しています）。
- 試合中のPushChangesが失敗したあとのログを、新しいコードの結果として集計する。
- 外部プラグインの「C++/UObject流儀を優先」のような指示を、UEFNプロジェクトにそのまま持ち込む。

## 確認したこと
- 片側だけ確認（v44.00のMCP実行）: 入口のツール、`call_tool`の呼び方。
- 片側だけ確認（v43.00のエディタ）: `tool_name`に結合した名前を渡すと見つからないこと、ダイアログの見分け方と閉じ方、StartSessionで未保存のマップが保存されること。
- 片側だけ確認（v43.00の実機）: プレイセッションの操作の挙動の表、ログの目印で待つ方法、自動判定とライブ編集の届き方。セッションの挙動はv44.00では測り直していません。
- 片側だけ確認（v43.00〜v43.10の実機・エディタ）: 反映でつまずきやすいところ、`toolset_name`の名前、ダイアログで止まる実例。
- 片側だけ確認（v44.00）: ApplyInputでの移動などを、MCPで読んだ位置とVerseのイベントで確かめたこと。
- 要確認: `.mcp.json`が最初からあるのか、ボタンで作るのか。
- 未検証: 起動時に既定でMCPサーバーが立ち上がるか、サーバーの起動・停止の方法、Unreal Assistantから外部エージェントを動かすときの制約、v43.10以降のセッション操作の実測値。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [McpInboxForRunningSession](McpInboxForRunningSession.md)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)
- [McpWriteVerification](McpWriteVerification.md)
