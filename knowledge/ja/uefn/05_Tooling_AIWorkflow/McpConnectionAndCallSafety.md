# UEFN MCP の接続と呼び出しの安全則

> 要約: UEFN 公式 MCP に接続する設定、標準ライブラリだけで書ける最小クライアント、呼び出しの直列化と戻り値確認の決まり。MCP を叩くスクリプトやエージェント設定を作るときに使う。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（入口のツール・`call_tool` は v44.00 の MCP 実行で確認。セッションの挙動の表は v43.x の実測で、v44.00 では測り直していない）

## 問題 / 背景
- MCP サーバーは UEFN エディタのゲームスレッド（メインスレッド）で応答する。並列に投げると衝突・ハングする。
- ツールによっては失敗を例外ではなく戻り値（`isError`、`returnValue` の false）で返す。結果を見ないと失敗に気付かない。
- 破壊系ツールには Undo 保証が無い。
- 素の UE 向け MCP 手順（C++ LiveCoding、PIE、`.uproject` 編集）は UEFN では読み替えが必要。

## 解決策

### 接続設定
- エンドポイントは `http://127.0.0.1:8000/mcp`（HTTP MCP、UEFN 起動中のみ）。「繋がらない」の第一原因は UEFN が起動していないこと。
- v43.00 から MCP と Python の設定は**エディタ設定**にある（リリースノート）。プロジェクトごとに `.uefnproject` で有効化する必要はない。`.mcp.json` は Fortnite インストール先に既存で、自作不要。`.uproject` / ini の編集も不要。未検証（v43 以降で変わった可能性）: 起動時に既定で MCP サーバーが立ち上がるか。
- Claude 側の MCP 接続が切れた（サーバー一覧から消えた）ときは、下の「最小クライアント」のような自作の小さなクライアントで `http://127.0.0.1:8000/mcp` を直接呼べる（`build` / `call <toolset> <tool> <json>` / `py <file>` のようなサブコマンドを用意しておく）。エディタが起動していれば MCP サーバーは立っている（ログ `Starting MCP server on port 8000`）。
- v44.00 のリリースノートでは、エディタ内の Unreal Assistant から外部の AI エージェントを動かせるようになった（手順と制約は未検証）。一覧には `BYOKGenericProvider.BYOKAuthoringLibrary`（自分の API キーでプロバイダを足す: ListProviders / Install / Test など）と `AIAssistantEditor.AIAssistantToolset`（GetProjectContext / GetDockedContext）がある。外から MCP に繋ぐ形と、エディタの中でエージェントを動かす形のどちらを使うかを、作業ごとに決める。
- Git Bash からパスを渡すと `/Proj/...` が Windows パスに書き換えられる → `MSYS_NO_PATHCONV=1` を付ける。

### 素の UE 手順の読み替え
| 素の UE | UEFN |
|---|---|
| C++ LiveCoding / 再ビルド | `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`（診断配列に Error が無い＝成功。[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) の 0） |
| PIE | `SessionToolset`（`StartSession` / `GetGameState` / `GetSessionStatus`、反映は `PushChanges(bVerseOnly=false)`。下の「プレイセッション」） |
| AgentSkillToolset | 登録されている（`ListSkills` / `GetSkills` / `CreateSkill` / `UpdateSkill`。v43.00 で確認、v44.00 の一覧にもある）。v44.00 では `CanvasToolset` などの説明文が、手順のスキルをこのツールで読んでから使うよう求める。MCP サーバーの instructions の中身は確かめていない |
| PIE の入力 | `InputToolset.ApplyInput`（v44.00。キー・Enhanced Input のアクションを押す・押し続ける。説明文には別プロセスのクライアントには届かないとあるが、v44.00 では UEFN のプレイセッションのクライアントに届いた（v44.00 実行）→ [McpCapabilityMatrix](McpCapabilityMatrix.md)） |
| プロジェクトを開く・作る | `ValkyrieEditor.ValkyrieProjectManager`（v44.00。確認ダイアログを出さずに進む、と説明文。人の作業中のエディタでは呼ばない） |
| `.uproject` / ini / `.mcp.json` の生成 | 不要 |

### プレイセッション（SessionToolset）を MCP で回す（片側だけ確認（v43.00 実機））
MCP だけでプレイセッションを起動し、Verse のログで実行時の挙動を確かめられる。この節がセッション操作の正本。v44.00 でもツールセットは `ValkyrieFortniteToolset.SessionToolset`（StartSession / StopSession / PushChanges / StartGame / StopGame / GetVerseOutput / GetSessionStatus / GetGameState / GetClientLogEntries に、ListClients が加わった）。下の表の挙動は v43.x の実測で、v44.00 では測り直していない。

| 操作 | 実際の挙動 | 扱い |
|---|---|---|
| `StartSession` | MCP の応答時間内に終わらず「Request timed out」を返すが、起動は続いている。起動からゲーム開始まで約 2 分（クック込み）。**未保存のマップも保存される**（umap の更新時刻で確認。片側だけ確認（v43.00 エディタ））。保存したくない実験物がレベルにあるときは起動しない | タイムアウトを失敗とみなさない。`GetSessionStatus` を数十秒おきに見る（UpdatingContent → Connected）。エディタログの `Complete Activity: LoadingNewContent` でも完了が分かる |
| ゲームの開始 | 起動するとゲームも自動で始まる（`GetGameState` = Running）。`StartGame` は「startable state ではない」を返す | `StartGame` は呼ばない |
| `PushChanges(bVerseOnly=true)` | 「Refresh command is not currently available」で使えなかった | `bVerseOnly=false` を使う。これもタイムアウト表示のあと完了し、ゲームが自動で再開した |
| 試合の進行中の `PushChanges(bVerseOnly=false)` | 「Timed out attempting to stop game before pushing!」で失敗したことがある。失敗の途中でラウンドが**古いコードのまま**再開し、自動プローブがもう一度走った。その直後にセッションが切れた | 失敗したら、その後の出力は古いコードのものとみなして捨てる。`StopSession` → `StartSession` で起動し直す（約 2 分）。直後に spawn した野生動物には AI（Agent）が付かないことがあったので、ラウンド再開直後の結果は信用しない |
| `StopGame` | タイムアウト表示になることがある。2 回目の `StopGame` のあと、サーバーとの接続が切れて Reconnecting のまま戻らなかった | 戻らなければ `StopSession` → `StartSession` で起動し直す。起動し直しがビーコン接続のタイムアウトで失敗したこともある。そのときはもう一度 `StartSession` する |
| `GetVerseOutput` | Verse の `Print` を読める。`cursor` / `runId` を渡すと前回より新しい分だけ読める（ページ送りで、前回までの実行分を除いて読める） | Print に固定の接頭辞（例 `[R07]`）を付け、正規表現で絞る。起動の完了待ちにも使える（下） |
| `SceneCaptureToolset.CaptureGameViewport` | `client_id` を渡すと Fortnite クライアントの画面が PNG で返る | `SessionToolset.ListClients` の client id を渡す（v43.x は `BeaconClientsToolset.ListClients`。[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)） |
| `FortPlayerToolset.GetLocalPlayerState` | `client_id` が要る。渡さないと「No game viewport world」 | `SessionToolset.ListClients` の client id を `client_id` に渡す |
- 長い操作（StartSession、PushChanges、StopGame）は「タイムアウト ＝ 失敗」ではない。必ず状態を問い合わせてから次の操作に進む。状態を見ずに同じ操作を重ねて呼ばない。
- エディタログ（`<UEFN の Saved>/Logs/UnrealEditorFortnite.log`）で待つ場合は、操作の前に `Complete Activity: LoadingNewContent` の件数を数えておき、件数が増えたら完了とする。失敗は `Channel State: .*失敗`（日本語エディタの表記）や「ビーコンに接続できませんでした」の行で分かるので、同じループで見て抜ける。待ちはバックグラウンドのシェルループ（5 秒おき程度）で行い、MCP を連打しない。
  ```bash
  f="<UEFN の Saved>/Logs/UnrealEditorFortnite.log"; n=$(grep -c "Complete Activity: LoadingNewContent" "$f")
  for i in $(seq 1 100); do m=$(grep -c "Complete Activity: LoadingNewContent" "$f")
    [ "$m" -gt "$n" ] && break; grep -q "Channel State: .*失敗" "$f" && break; sleep 5; done
  ```
- **ログの目印で待つ**（片側だけ確認（v43.00 実機））: プローブの最初の Print（例 `[P01]`）を目印にして、`GetVerseOutput` を数十秒おきに呼び、目印の行が出たら起動完了とみなす。StartSession のタイムアウトを無視したまま、エディタログを見ずに MCP だけで待てる。前の実行の行と混ざらないよう、起動前に読んだ `cursor` 以降だけを見る。
- 再接続（Reconnecting）が 5 分たっても終わらないときは `StopSession` → `StartSession` で起動し直す。
- 実行時の挙動の確かめ方: 確かめたい項目ごとに小さな関数を書き、セッション開始時に自動で順に実行してログに出す component を、ゾーンと関係しない entity に 1 つ付ける。結果は `GetVerseOutput` で読む。人の操作が要らず、同じ条件で何度でも繰り返せる。
- プレイヤーの移動は Verse で行う（`TeleportTo` など）。v43.x では Fortnite クライアントへの合成キーボード入力は届かなかった（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。v44.00 の `InputToolset.ApplyInput` は UEFN のプレイセッションのクライアントに届いた（v44.00 実行。[McpCapabilityMatrix](McpCapabilityMatrix.md)。説明文には、別プロセスで動く PIE クライアントには届かないとある）。

### プレイセッションの反映の追加の癖（片側だけ確認（v43.00〜v43.10 実機））
上の表を補う。大きめのプロジェクト（Verse ファイルが数百）での記録。
- `PushChanges(bVerseOnly=true)` は、全体の反映の直後に 1 回ほど通るだけで、以後は「The Refresh command is not currently available.」で断られることが多い。断られたのに気付かず、**古いコードのまま検証していた**回があった。確認スクリプトは「Verse だけの反映を試す → 断られたら全体の反映」にし、反映後は新しいコードの印（新しい Print）が出るのを見てから検証する。
- `bVerseOnly=false` は 3〜5 分かかり、MCP は「Request timed out」を返すが裏で最後まで進む。待つ間はセッションの状態をバックグラウンドのスクリプトで見張り、ほかの作業を並行する。反映の後にゲームが始まっていなければ `StartGame` を呼ぶ（接続前は「not in a startable state」）。
- 反映を始めた後に変えたもの（島の設定など）は、そのセッションには入らない。反映の途中で BuildAll すると送っている中身とぶつかるので、完了を待つ。再度の反映はエディタ側で取り消されることがある（ログ `Failed: canceled by user`）。そのときは新しい変更は送られていない。
- 「ゲームを停止中」が約 10 分続いて停止がタイムアウトし、もう一度反映すると通ったことがある。長い起動が 13 分待って Disconnected で終わることもある。ログを見て起動し直す。
- BuildAll はセッション中の MCP（ライブ編集）の経路を切った（v43.x。当時は `VerseToolset.BuildAll`）。ゲーム内での確認には反映が要る。
- エディタを再起動するとログファイル名が変わる（末尾に `_2` など）。ログを見張るスクリプトは最新のファイルを選ぶ。
- セッションが切れていると `PushChanges` は「No connected session to push to」で失敗する。`StartSession` からやり直す（片側だけ確認（v43.10 実機））。
- `bVerseOnly=true` は通っても「Verse のホット リロードに失敗」になることがある。そのときは全体の反映か、セッションの立て直しに切り替える。
- 起動・反映の完了は、ゲーム側に問い合わせる自作の受け口（MCP 用の component のツール）が答えるまで、10 秒おきに最大 10 分ほど待つスクリプトで待ち合わせると安定した。クックの成否は `LogsToolset.GetLogEntries` を `LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error` で絞る（[04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md) の 1）。
- `GetVerseOutput` には、前の日の別のプロジェクトの出力も残っていた。必ず `runId` と `cursor` で今回の分だけ読む。
- 検証に失敗した直後に MCP が落ち、クライアント側の再接続でも戻らなかったが、少し後に戻ったことがある。すぐに作業を投げ直さず、エディタのダイアログ（呼び出しの安全則 7）とログを見る。
- セッション系の `toolset_name` は `ValkyrieFortniteToolset.SessionToolset`（片側だけ確認（v43.10 エディタ））。
- セッション操作の実測（v42.40・v43.00。v43.10 以降は未検証）: `StartSession` は完了まで応答しないので別スレッドで投げ、`GetSessionStatus` / `GetGameState` とエディタログで進行を追う。`session=Connected` は 2 回現れる（ビーコン接続直後、クライアント参加時）ので、クライアント参加の目印は `game=Running`（`StartGame` は不要）。`PushChanges(bVerseOnly=true)` は 22〜24 秒で反映してシミュレーションが再起動する（`OnBeginSimulation` が再び走る）。`StopGame` は `not currently available` を返すことが多く、`StopSession` で切断する。クライアントが 5 分接続しないとサーバーは終了する（初回のダウンロードが長いと起きる）。ゲーム内の `Print` はエディタログの `LogVerse` に出る（`GetClientLogEntries` は `No client log was found`）。
- ゲーム内の Verse を MCP で操作する受け箱方式、ライブ編集の経路が止まる件、非公開版のログがエディタから見えない件は [McpInboxForRunningSession](McpInboxForRunningSession.md)。MCP の読み書きの癖（`GetProperties`、`_Override`、死んだバインディング）は [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)。

### 実行時の確認を自動判定する（片側だけ確認（v43.00 実機））
- **Verse 側：結果を JSON 1 行で出す**
  - 例: `[J] {"id":"R07","ok":true,"detail":"…","expected_v4300":"…","epoch":…,"clock":…,"sim":…}`
  - v43.00 の Verse には JSON を書き出す関数が無い。`/UnrealEngine.com/JSON` にあるのは `Parse` と `value.As*` だけ。そのため文字列で組み立てる。
  - 出す前に `Parse[]` → `AsObject[]` → `["id"].AsString[]` で読み直し、自己チェックする。`"` と `\` は逃がす。float の補間（`{F}`）はそのまま JSON の数値になる。
  - `ok` には「前に確認したバージョンの観測値と同じか」を入れる。次のバージョンで挙動が変わったら ok=false になる（回帰検出）。最後に `id="DONE"` を出す。
- **時刻**
  - `GetSecondsSinceEpoch()` と `SecondsSinceEpochClock.GetSeconds()` は同じ値（UTC の Unix 時刻）。
  - 同じトランザクションの中では値が変わらない。Sleep を挟むと進む。
  - ホストの `time.time()` との差は約 0.5 秒（ログ転送の遅れ込み）。ホスト側のログと突き合わせるときの基準に使える。
- **ホスト側**
  - エディタの Python で `GetVerseOutput` を最後まで読む（`cursor` / `runId`、`bHasMore`）→ `[J]` を `json.loads` → 最後の DONE までの 1 回分を集計する → JSON と Markdown のレポートを書く。
  - 集計は自作のスクリプト（`run()` を呼ぶと `failed` を返す形）にしておく。
- **ライブ編集（セッション中にエディタで変えたもの）**（片側だけ確認（v43.00 実機。MCP で書いて受け手の Print が `GetVerseOutput` に出るまでを計測））

  | 変えたもの（MCP） | 送り直しなしで届くか | MCP → Print が見えるまで |
  |---|---|---|
  | component の `@editable`（int / float / logic / enum / string / vector3 / `[]int` / `?entity`。`var` でなくても）（v43.x の `SetComponentProperty`。v44.00 では `ObjectToolset.SetProperties` が相当すると考えられるが、届き方は未検証） | **届く** | 0.085〜0.16 秒 |
  | 文字列の `@editable`（長さ） | 届く。中身・長さともそのまま | 100 文字 0.08 / 1 万 0.16 / 10 万 0.52 / 100 万 10.2 秒 |
  | entity の位置・スケール（`SetEntityTransform`） | 届く。**double のまま一致**（2^52+1、1+2^-52、9.2e18 まで） | 0.10〜0.16 秒 |
  | entity の回転 | 届く（約 1e-14〜1e-12 度ずれる。数値を載せる用途には向かない） | 同上 |
  | mesh の Visible / Collidable / Enabled、既存の component を外す | 届く | 0.09〜0.32 秒 |
  | entity を足す・消す・親を変える、component を足す（Verse の component を含む） | **届かない**。`PushChanges(bVerseOnly=false)`（約 90 秒）が要る | — |
  | Verse のコードの変更 | `PushChanges(bVerseOnly=true)`（約 28 秒で新しいコードが動く。ライブ編集で変えた値は残る。エディタに leaked objects の警告） | — |

  - 速く書き続けると途中の値は飛ぶが、最後の値は必ず届く（サーバーは 1 秒に 30 フレーム → 1 秒に約 30 回まで）。
  - **MCP からセッション中のゲームへ命令を送る経路**: 文字列の `@editable`（受け箱）に「まだ返事の無い命令の列」を JSON で書き、受け手の Verse が処理して返事を Print する。1 件ずつで往復 平均 0.12 秒（約 7 件/秒）、まとめて書くと 300 件 0.55 秒・1000 件 2.8 秒（誤り 0）。二進法（N 個の子のスケール 0/1）でも届くが、文字列より桁違いに遅い（約 74 bit/秒）。
  - 受け手は実行時エラーで止まらない書き方にする（大きな float を `Floor[]` で int にすると失敗ではなく実行時エラー `ErrRuntime_IntegerBoundsExceeded` で OnSimulate が止まる。範囲を先に確かめる）。
  - 以前の観察では「`@editable` の値は届かない（エディタ側だけ変わる）」だった。同じ v43.00 の別の機会には届いた。違いの条件は未検証（届かなかったときの手順・component の種類）。
  - 位置を詰める・値を試す・命令を送る作業は、ライブ編集で回せる。entity や component の追加・Verse の変更だけ PushChanges が要る。
- **流れ**
  1. `StartSession`
  2. ログの `LoadingNewContent` 完了を待つ
  3. 数秒待って DONE が出るのを待つ
  4. 集計スクリプトを実行する
  5. `failed` を見る

### 最小クライアント（JSON-RPC over HTTP）
- 入口のツールは `list_toolsets` / `describe_toolsets`（名前の配列と `include_schemas`）/ `describe_tools` / `call_tool`（片側だけ確認（v44.00 MCP 実行））。v43.x の `describe_toolset`（単数）は v44.00 には無い（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。
- `initialize` の応答ヘッダ `Mcp-Session-Id` を以後のリクエストに付ける。`Accept: application/json, text/event-stream`。
- Toolset のツールは `tools/call` の `name:"call_tool"` に `{toolset_name, tool_name, arguments}` を包んで呼ぶ。
- `toolset_name` は登録名の完全形で渡す（v44.00 の例 `EntityEditor.SceneGraphEditorSubsystem`、`EditorToolset.ObjectToolset`、`SolarisEditor.VerseSourceEditorSubsystem`、`ValkyrieFortniteToolset.SessionToolset`）。本文中の略記は、`list_toolsets` かスキーマ記録で完全名を確かめる。
- `tool_name` は短い名前だけ（`CreateMaterial`、`BuildAll`）。結合した名前（`EditorToolset.MaterialToolset.CreateMaterial`、`MaterialToolset.CreateMaterial`、`VerseToolset.BuildAll`）を `tool_name` に渡すと `Tool '…' not found` になった。キー名も `toolset_name` で、`toolset` では通らなかった。片側だけ確認（v43.00 エディタ）。v44.00 の `call_tool` も同じ形で呼べた（片側だけ確認（v44.00 MCP 実行））。
  ```json
  {"toolset_name": "EditorToolset.MaterialToolset", "tool_name": "CreateMaterial",
   "arguments": {"folderPath": "/<Proj>/<フォルダ>", "assetName": "M_Test"}}
  ```
- Python を渡すツール（`PythonScriptingTools.execute_python`）の引数は `{"script": {"language": "Python", "content": "…"}}`。`code` キーでは失敗する。v44.00 では最後の式の値が結果に入り、`print` は Output Log に行く（[UefnPythonBasics](UefnPythonBasics.md)）。
- 結果は `content[].text` の JSON、さらに `{"returnValue": ...}`。値が JSON 文字列のこともあるので二段で unwrap する。`isError` を必ず見る。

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

### 呼び出しの安全則
1. **直列に呼ぶ**。並列呼び出しはしない。
2. **戻り値を必ず確認**する（`isError`、`returnValue` が false / 空）。
3. **破壊系の前に退避**: `VerseSourceEditorSubsystem.WriteFile / Replace / Delete / Move`、`SceneGraphEditorSubsystem.DeleteEntity / RemoveComponent / ReplaceEntity / ApplyPrefabEdits`、`AssetToolset.Delete` は Undo 保証なし。`ValkyrieProjectManager.CloseProject` は未保存の変更を保存せずに閉じる（説明文） → 作業前にリビジョン管理へコミットするか、対象をバックアップ。
4. **タイムアウトは失敗とは限らない**: StartSession / PushChanges / StopGame は「Request timed out」を返しても処理が続く。状態を問い合わせてから次へ進む。
5. **ハングしたら**ビルド中・レベルロード中・セッション更新中・モーダルダイアログ表示中を疑う。ダイアログ（チェックアウト確認、削除確認）が出ている間は MCP 全体が応答しない。待つか人にダイアログを閉じてもらってから再試行。
6. **書いたら読み戻す**（[McpWriteVerification](McpWriteVerification.md)）。
7. **ダイアログで止まったときの見分け方と閉じ方**（片側だけ確認（v43.00 エディタ））: エディタのプロセスの可視ウィンドウをタイトルで列挙すると、モーダルダイアログがタイトル（例「編集できないアセット」）として見える（PowerShell から `EnumWindows` / `GetWindowText`）。原因はエディタのログ末尾（`SourceControl: Error: … はチェックアウトされています` と `Undo …`）で分かる。ユーザーの許可があれば、そのウィンドウへ `WM_CLOSE`（`PostMessage(h, 0x0010, 0, 0)`）を送ると閉じて MCP が戻る（キャンセル扱い。取り消された変更は戻らない）。デスクトップ操作の自動化ツールはエディタをアプリ名で見つけられないことがあるので、Win32 で閉じる方法を控えておく。
   - **MCP が急にタイムアウト → unavailable になったら、まずダイアログを疑う**（片側だけ確認（v43.00〜v43.10 エディタ））。実例: 「編集できないアセット」（最新リビジョンに同期していない）、検証の失敗、起動時の「Verse のビルドエラー」（開いている間は MCP がつながらない。人に「再構築と検証」を押してもらう）。ダイアログの文と途中までの作業（外したまま付けていない component など）を表にして人に送り、閉じてもらってから再開する。エディタのボタンはバックグラウンドのクリック（ウィンドウへのメッセージ送信）では反応しないことがあり、本物のカーソル操作が要った。
   - **閉じるのは人**: AI がダイアログを閉じる（`WM_CLOSE` を送るなど）のは、ユーザーがそれを認めたときだけ。認められていなければ、ダイアログのタイトル・ログ末尾の原因を添えて人に知らせ、閉じてもらう（実行時エラーのダイアログ「An unrecoverable Verse runtime error occurred!」で MCP が止まったときも同じ）。

## アンチパターン
- 複数ツールを並列で投げる。
- StartSession などのタイムアウトを失敗とみなし、同じ操作を重ねて呼ぶ。
- UEFN 内 Python（メインスレッド）から MCP の HTTP を同期で呼ぶ → デッドロック（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。`execute_python` の中から他のツールを呼ぶなら `call_tool` を await する（v44.00 の説明文。v43.x では `toolset_registry.execute_tool` の await でデッドロックしないことを確認）。
- 試合中の PushChanges が失敗したあとに出たログを、新しいコードの結果として集計する。
- 外部プラグインの「C++/UObject 流儀を優先」のような指示を UEFN プロジェクトにそのまま注入する。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [McpInboxForRunningSession](McpInboxForRunningSession.md)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)
- [McpWriteVerification](McpWriteVerification.md)
