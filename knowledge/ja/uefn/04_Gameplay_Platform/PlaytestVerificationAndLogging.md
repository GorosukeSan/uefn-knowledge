# 実機検証とログの取り方

> 要約: ビルドは通ったのにゲーム内で動かない、ログが取れない、原因が絞れない。そんなときの確かめ方とログの残し方をまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## ここでつまずきやすい

BuildAllが0件でも、ゲーム内で動くことの証明にはなりません。配置やタグ、設定の漏れは検出されないからです。

それに、Verseからはファイル出力ができないので、時系列の動きを外へ持ち出しにくいです。失敗したときのPrintしか無いと、うまくいった場合の流れも追えません。

### 1. 成功の段階を書き分ける

「BuildAllエラー0」「診断が空配列」「レベルに配置済み」「実機で確認」「人がレビュー」は、区別して記録します。各段階の意味と、新規ファイルがビルド対象に入っているかの確かめ方は、[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)の3の表を見てください。

変更作業は、ソース管理へチェックインしてから、スクリプト実行、ログ確認、保存、Validationの順に進めます。

### 2. ログの書式

すべてのPrintに`[component名]`のような固定のプレフィックスを付けて、「何が起きたか」「何が足りないか」を書きます。componentが無い、デバイスが未設定、子entityが足りない、といった前提不足を黙って失敗させないようにしましょう。失敗のログは対象ごとに1回だけ出して、ループで連打しないようにします。

調べるときは、時点を分けて値を出します。例えば、テレポート到着の直後・0.5・1・2・5秒後に、entityの位置とキャラの位置、Volume内かどうかを出します。entityとキャラ本体の位置がずれるケースは、これで見つかりました。判定オフセットのような調整値も、ログの平均から決めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 到着の直後と数秒後の位置を、決まった接頭辞を付けて出す
arrival_probe_device := class(creative_device):
    @editable
    Teleporter:teleporter_device = teleporter_device{}

    # 直前の出力からの待ち時間（秒）。到着の 0, 0.5, 1, 2, 5 秒後になる
    ProbeWaits:[]float = array{0.0, 0.5, 0.5, 1.0, 3.0}

    OnBegin<override>()<suspends>:void =
        ArriveSubscription := Teleporter.TeleportedEvent.Subscribe(OnArrived)
        defer:
            ArriveSubscription.Cancel()
        Sleep(Inf)

    OnArrived(Agent:agent):void =
        spawn{ Probe(Agent) }

    Probe(Agent:agent)<suspends>:void =
        for (Wait : ProbeWaits):
            Sleep(Wait)
            Now := GetSimulationElapsedTime()
            if (Character := Agent.GetFortCharacter[]):
                Position := Character.GetTransform().Translation
                Print("[arrival_probe] t={Now} x={Position.X} y={Position.Y} z={Position.Z}")
            else:
                Print("[arrival_probe] t={Now} キャラクターが無い")
```

到着の直後から数秒後まで、同じ接頭辞で位置を出す装置です。あとは接頭辞で絞れば、位置がいつずれたかを時系列で追えます。キャラが取れない場合も、黙らずに1行出します。

### 3. 実機ログの取得

ゲーム内のログは、MCPのセッション系ツールで取れます。VerseのPrintは`SessionToolset.GetVerseOutput`で読めて、`cursor`と`runId`を渡すと新しい分だけ読めます。`GetClientLogEntries`はcomponent名の正規表現で絞ります。セッションがDisconnectedの間は取れません。

MCPの`StartSession`でプレイセッションを起動して、ゲーム内の確認に使うこともできます。起動は「Request timed out」を返しても続いていて、約2分でゲームが自動で始まります。手順と注意は、[05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)の「プレイセッション」にあります。v42系では、MCPからのセッション開始がplay modeでないと止まり、ゲーム内の確認に使えなかった記録があります。

### 4. 見えない当たり判定の犯人探し

見えない何かに引っかかる場合は、全entityのCollidableを走査します。そして、キャラのカプセルを格子状の点から掃引して、当たる高さを特定します。犯人は、使われなくなった古い仕組みの残りでした。なお、エディタのレイは、Collidableを切っても当たることがあります。

### 5. ログを外へ出せないときの回収

位置や向きを量子化して、チェックサム付きの短い文字列に詰める方法があります。画面に表示して、スクリーンショットから復元する形です。これは案の段階で、未検証です。

### 6. MCPで実機を動かす検証は「位置で起こす」

区画への入場などは、入口のVolumeへテレポートして起こします。MCPから機能の内部関数を直接呼ぶのは、位置では起こせない操作に限ります。準備完了の合図や途中参加のような、キー入力の代わりになるものです。内部関数を直接呼ぶと、機能Bの最中なのに会話画面が出たまま、といった普通は起きない状態が出ました。

命令の受け口が1件ずつ処理する作りなら、並列に送らないでください。検証スクリプトがNGを出したら、コードを直す前に、仕様が変わって期待が古いだけではないかをログで確かめます。新しいセッションでは前提のアイテムを持っていないこともあるので、事前の準備も見てあげましょう。

反映した後は、新しいPrintなどで新しいコードが動いていることを確かめてから、検証を流します（[05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)のプレイセッション）。

### 7. 公開前の非公開版（プライベートバージョン）のサーバーの実行時エラーは、手元のエディタでは読めない

エディタのログ（`Verse Runtime Errors`）や`SessionToolset.GetVerseOutput`で見えるのは、UEFNのセッションのものだけです。非公開版のPrintや実行時エラーは、このエディタからは見えません。管理画面の側で確認できるかは、まだ試していません。

切り分けは、同じサーバーに正常な人がいたかと、公開版・非公開版・UEFNのセッションのどれか、で行います。正常な人がいれば個別の状態の破損、いなければVerse全体の停止が候補です。

「UIが出ない」場合の見分け方も、ここからは未検証です。Verseから書く文字が空で、UMGの既定の画像だけが残る見え方は、Verseが止まっている見立てと合います。ただ、止まるならそのサーバーの全員に影響するので、他に正常な人がいるなら可能性は低いです。

個別に壊れる場合は、プレイヤー別の状態を持つUIの管理側に、古い状態が残る経路を疑います。例えば、入力モードが`All`の画面を`player_ui`に2つ足すと、先のものが押し出されます。ある機能が0.5秒ごとに画面の有無を見て閉じる作りだと、「画面を開けない」と同じ症状に見えます。

「動かない人が特定のアイテムを持っている」という手がかりは、テスト購入の履歴があるアカウントを意味する可能性があります（[EntitlementsAndOffers](EntitlementsAndOffers.md)の9）。

Verse全体が止まる原因は、次の形をスクリプトで機械的に洗い出せます。

1. `Sleep` / `Await`も`break` / `return`も無い`loop`
2. 抜け道だけで回る`loop`
3. 止まる処理が`if`の片方の枝にしか無い`loop`
4. 関数の自己再帰
5. シーンeventを「受けて送る」関係の循環
6. `Subscribe`の即時呼び出し

あるプロジェクトでは、必ず止まらなくなる箇所は0件でした。上限の無い掃き出しのループのような弱い箇所は見つかりましたが、実際の原因ではありませんでした。

また、完了イベントを待っている側がいるのに、中断・撃破・強制移動でUIが消える、という型もあります。完了イベントが送られないので、待つ側が永久に止まります。閉じる以外の終わり方でも通知が出るか、タイムアウトがあるかをレビューで確かめてください。

### 8. セッション操作の実測値

`StartSession`は完了まで応答しないので、別スレッドで投げます。進み具合は`GetSessionStatus` / `GetGameState`とエディタのログで追います。`session=Connected`はビーコンの接続直後とクライアントの参加時の2回出るので、参加した目印は`game=Running`です。StartGameは不要です。ゲーム内のPrintはエディタログの`LogVerse`に出ます（`GetClientLogEntries`は「クライアントのログが無い」と返します）。

`PushChanges(bVerseOnly=true)`は22〜24秒で反映し、シミュレーションが再起動してOnBeginSimulationがもう一度走ります。StartSessionは未保存のパッケージを自動で保存します。StopGameは「使えない」と返すことが多いので、StopSessionで切断します。クライアントが5分つながらないとサーバーは終了するので、初回のダウンロードが長いと起きます。

v43.00で、toolset名が`ValkyrieFortniteToolset.SessionToolset`と`VerseToolset.VerseToolset`に変わりました。呼び出すときは`toolset_name`と`tool_name`を分けます。

Verseだけの反映は、全体の反映の直後に1回しか通らないことがあります。2回目は「Refresh command is not currently available」と出ます。componentを足したときは、全体の反映が必要です。pushが使えない、処理中のエディタに拒否された、という場合は、アセット込みの全体の反映（4〜5分）に切り替えます。

それと、セッションを始める前に、前回のMCPの命令が受け箱に残っていないか確認してください。残っていると、受け箱のパッケージが勝手に保存されたり、古い命令がもう一度実行されたりします。

### 9. コード読みで決まらない不具合は「機能を段階的に削った変種」を並べて切り分ける

2セッションかけてコードを読んでも、原因が決まらない入力の不具合がありました。そこで、機能を段階的に削った5つの変種（アイテムならレアリティ別）を最初に全部配り、ユーザーが順に試しました。仮説が結果表と食い違うたびに捨てられて、「装備しただけで壊れる」という決定的な観察にたどり着きました（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の7）。

壊れた状態がセッション中に戻らない不具合は、試すたびに新しいセッションにします。試す順は、壊れない見込みの変種からです。このとき壊れない見込みだったのは、機能が全部入った版でした。削った版を先に試したら、そこで壊れて残りが試せなくなりました。

試験用の変更は巻き戻す前提で別に持ち、残す修正だけを外に記録してから戻します（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)の7）。効かなかった試しは、変更履歴に1行だけ残すと、同じことを繰り返さずに済みます。

試験用のアイテムは、ラウンド開始の後に配ってください。島への参加直後に配ったら、付与は成功していたのに消えていました。ラウンド開始の約2秒後に走る、持ち物の全削除（RemoveAllCustomItems）と復元が原因です。ラウンド開始後に配って、ラウンド前の待機中だけ2秒ごとに足りない分を配り直す形にしました。「渡されない」ときは、まずログの時刻で付与が成功したかを確かめましょう。

### 10. Escのサイドバーとゲームメニューで試験を楽にする

Escでサイドバーが出ます。島の上（Createモード）のゲームメニューには、Team Select、Respawn、Island Settings、Back to Hub、Start Gameがあります。Team Selectは自分のチームを選べるので、チーム戦の試験で自分を別のチームに入れて、Playモードで試せます。

ロビーとハブでは出る項目が違って、Respawn、Team Select、Back to Hubはハブにあり、ロビーにはありません。

## やってしまいがちな書き方

「ビルドが通ったので完了」と報告してしまうのと、プレフィックス無しのPrintを散らすのは避けましょう。

## 確認したこと
- 片側だけ確認（v43.00実機）: 3のVerseのPrintの読み方と、StartSessionでの起動。
- 片側だけ確認（v43.10実機）: 6の「位置で起こす」検証。
- 片側だけ確認（v42.40・v43.00で観測）: 8の実測値。
- 片側だけ確認（v43.10実機。ユーザーが順に試した）: 9の変種での切り分け。
- 片側だけ確認（ログの時刻順）: 9の試験用アイテムが消える原因。
- 公式ドキュメントの内容（実機では見ていない）: 10のサイドバーとゲームメニュー。
- 未検証: 5の回収方法（案）。7の非公開版のエラーを管理画面側で見られるかと、「UIが出ない」の切り分け。

## 関連
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
