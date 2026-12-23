# 実機を使わない検証（思考シミュレーション＋エディタ照合＋実機ログ設計）

> 要約: ビルドは通ったのに、参加や離脱、ラウンド遷移の順番でバグが出そうで不安なときに、プレイテストの前に候補を洗い出す方法です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## はじめに

ビルドが成功しても、ゲーム内のイベント順序が正しいとは限りません。コードだけ見ても分からず、レベルに何台、どんな設定で置かれているかで挙動が変わります。しかも、今あるPrintが失敗系ばかりだと、正常系の時系列が実機のログから取れません。

そこで、コードをたどる思考シミュレーション、レベルの実値との照合、実機ログの設計の順に進めます。AIに順序依存の処理を確かめさせるときにも使えます。

### 1. 思考シミュレーション

コードを関数の呼び出し順にたどって、記述を3つに分類します。

- 確定（コードに明記されている）
- 条件付き（参照や配置が成功していれば）
- 要実機確認（イベントの順序や伝播に依存する）

### 2. エディタ照合

MCP（EntityToolset / SceneTools / ObjectTools / CaptureViewport）で、Island Settings、デバイス設定、地点の数、IDといったレベルの実配置値を読みます。そしてコードの前提と照らします。コードの既定値は信じず、レベルで上書きされた値を実測しましょう。

次に、「配置数 × コードの組み合わせ」から、具体的なバグ候補をP1〜P3で並べます。同じイベントを複数の地点componentが全員分処理して、多重テレポートになる、といった候補です。

設計と一緒に、**配置の矛盾チェッカー**も作ります。その設計で「エラーも警告も出ずに壊れる」置き方を規則にして、MCPの読み取りだけで照合します。

- 親子に意味がある設計では、進行ノードやゲームのルートのような、決められた祖先の下に無い部品を見ます。
- 手で登録する設計では、参照が空、登録配列がレベルに無いentityを指す、置いたのに未登録、を見ます。
- システムで回す設計では、データはあるのにシステムcomponentが無い状態を見ます。
- 共通の規則は、クラスが消えたcomponentと、世界に1つのはずのものが2つある状態です。

entityの親子は、refPath（`…LevelEntity.LevelEntity.<親>.<子>`）から読めます。プロパティを読まずに判定できる規則ほど、速くて確実です。複数の方式で試した例では、正常な配置は検出ゼロで、わざと壊した配置は壊した種類をすべて検出できました。

### 3. 実機検証の設計

実機の手順と、必要なログを設計します。ログに入れるのは、時刻、匿名のプレイヤー番号、区画ID、チーム、回数、位置です。「ビルド成功はゲーム内順序の証明ではない」と書いておきましょう。正常系のログが無い場合は、診断コードを足してから検証してください。

実機のログは、Printに固定の接頭辞を付けておきます。`SessionToolset.GetVerseOutput`で`cursor` / `runId`を使って差分を読み、接頭辞で絞ります。`GetClientLogEntries`もcomponent名の正規表現で絞れます。ただし、`GetSessionStatus`がDisconnectedの間は取れません。

順序や言語仕様の疑問は、componentにまとめるのがオススメです。確かめたい項目ごとに小さな関数を作り、セッション開始時に順に実行してログに出します。人が操作しなくても、同じ条件を何度でも試せます（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)の「プレイセッション」）。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

probe_event := class(scene_event):
    Label:string

# セッション開始時に、順序の疑問を 1 つずつ実行してログに出す
order_probe_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        ProbeSendOrder()
        ProbeSpawnOrder()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Probe := probe_event[SceneEvent]):
            Print("[order_probe] received {Probe.Label}")
        false

    # SendDown の受信は、次の行より前か後か
    ProbeSendOrder():void =
        Print("[order_probe] before send")
        Entity.SendDown(probe_event{Label := "send"})
        Print("[order_probe] after send")

    # spawn した中身は、次の行より前に動き始めるか
    ProbeSpawnOrder():void =
        Print("[order_probe] before spawn")
        spawn{ SpawnedBody() }
        Print("[order_probe] after spawn")

    SpawnedBody()<suspends>:void =
        Print("[order_probe] in spawn")
```

疑問ごとに小さな関数を1つ作り、開始時に順に流す形です。ログの並びがそのまま答えになるので、人が操作しなくて済みます。項目を足すときは、`OnSimulate`に1行足すだけです。

## やってしまいがちなこと

コードを読んだだけで「正しく動く」と結論したり、レベルの配置数を確かめず1台の前提で順序を考えたりしないようにします。親子や登録に意味を持たせた設計は、配置のチェックも一緒に運用してください。置き間違いが、無言で「動かない」になります。

## 確認したこと
- 片側だけ確認（v43.00エディタ）: 配置の矛盾チェッカー。
- 片側だけ確認（v43.00実機）: 実機ログの読み方。

## 関連
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
