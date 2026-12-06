# デバッグ機能の出し分けと公開前の安全策

> 要約: デバッグ表示・デバッグ UI を本番で無効にする方法（`session_environment`、既定無効、置き場所）、本番に残す隠し機能のアクセス制御、公開前の削除・整理の原則。公開前に配置値のテスト値残りと参照の付け忘れを全数で洗う手順もある。
> 対象: UEFN v43.00 ／ 確かさ: 公式の宣言（digest）に基づく。実機での判定は未検証。6 は片側だけ確認（v43.10）

## 問題 / 背景
- デバッグ機能や判定 Volume の可視化を公開前に消し忘れる。
- 「テスト用フォルダに置く」「コードで無効化」はいずれも公開パッケージから除外される保証にならない。
- デバッグ用アセットが配置済みアセットからクラス参照されていると、ファイル移動で参照が切れる。

## 解決策

### 1. session_environment で出し分ける
- `GetSession().Environment()` は Edit（UEFN から開始）/ Private（プレイテスト）/ Live（公開）。
- 判定 Volume の可視化は Edit のときだけにし、判定（Queryable）自体は残す。例外にしたい Volume は上位 component から「全セッションで表示」を指定できるようにする（呼ぶ順序に依存しない作り）。
- デバッグ機能は `session_environment.Live` でないときだけ有効にする。

（型チェック済み・v44.00）

```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

debug_gate_device := class(creative_device):

    @editable
    DebugEnabled : logic = false

    # Edit セッション（UEFN から開始）のときだけ成功する
    IsEditSession()<transacts><decides>:void =
        GetSession().Environment() = session_environment.Edit

    # Live（公開）以外で、かつ有効化フラグが立っているときだけ成功する
    CanUseDebug()<transacts><decides>:void =
        DebugEnabled = true
        GetSession().Environment() <> session_environment.Live

    OnBegin<override>()<suspends>:void =
        if (IsEditSession[]):
            Print("判定 Volume の可視化を出す")
        if (CanUseDebug[]):
            Print("デバッグ UI を有効にする")
```
- API は digest の宣言: `(Session:session).Environment()<transacts>:session_environment`。digest のコメントでは Edit = UEFN から始めたセッション、Private = プレイテストなど、Live = 公開体験。実機で Private / Live がどう判定されるかは未検証。

### 2. 三重の防御
- デバッグ用 component / UI はテスト用フォルダに置く、`DebugEnabled` のような有効化フラグの既定値を false にする、Live では有効にしない。
- それでも公開パッケージへの混入は別途確認する。通常機能の Verse をコード規約の確認範囲外の場所に置かない。
- 既定で無効にするだけでなく、**デバッグ UI を開いていないプレイヤーの分は一切更新しない**。プレイヤーごとに毎秒、一覧を「全部消してから書き直す」作りだと、1 人あたり毎秒数百回の `SetText` / `SetVisibility` が全員分走り、行の組み立ても O(N) × N 人で O(N²) になる（コード読みからの見積もり。未検証）。開いている人にだけ、変わった行だけ書く。
- デバッグ用のパスコードや合言葉をソースに直書きしない（公開するライブラリ・島には持ち込まない）。

### 3. デバッグ UI は通常の進行経路を通す
- Widget Blueprint を作らず Verse UI（canvas / button / text_block）で量産し、一覧は子 entity の component から自動生成する（配列登録不要）。押しても閉じず連続操作できるようにする。
- 「ラウンドスキップ」なども通常の終了経路（生存 0 → 終了）を通し、本番と同じ進行になるようにする。

### 4. 本番に隠し機能を残す場合のアクセス制御
- 自作の安定 ID の許可リスト＋パスコード＋失敗回数での永続ロック、などで制限する例がある。パスコードをソースにハードコードすると共有リポジトリで漏れるので注意する。

### 5. 削除より「非表示・移動」、削除するなら参照確認と退避
- 目的不明の配置物は削除せず移動、旧アセットは非表示、シーケンスはキーを消さずセクションを OFF。
- 削除するときは参照元を洗い出し、外部アクタのファイル・関連 `.uasset`・設定値の一覧を退避してから行う（トリガーから参照されていたテスト用アクタを消した事例あり）。
- ゲーム中に消すアクタは `bHidden` だけでなく衝突も `NoCollision` にする。エディタの目アイコンは保存されない一時状態。

### 6. 公開・チェックインの前に、配置値の「テスト値残り」と「参照の付け忘れ」を全数で洗う（片側だけ確認（v43.10））
- テストで手入力した値（例: 回数を大きな値にした）が、無関係なチェックインに混ざって本番へ入っていた。MCP で配置済みの Verse component の数値欄を全部読み、コードの既定値と比べる（差分は多数出たが、テスト値の混入はそのうち 1 件で、残りは意図した設定だった）。出どころはリビジョン管理のファイル履歴と旧版の取り出しで追う。
- 同じ要領で、参照の欄（デバイス・entity・アセット・プレハブ・配列）が空のものを全部列挙し、セッション開始ログの「未設定」と突き合わせる。空でよい設計か本当の付け忘れかはコードで判断する（このときは音の参照 2 つが本当の付け忘れだった）。本番の値が仕様書に無いものは人に確かめる。
- チェックイン前の確認項目: 作業ファイルと競合マーカーの残り、未保存のパッケージ、実行時にしか変わらない MCP 受け口の entity、変更履歴に個人のパス・人名・作業スクリプト名が無いか。
- テスト値は配置値ではなく、レベルの外（デバッグ用の設定 entity や MCP からのライブ編集）で変える。

## アンチパターン
- 本番でデバッグ機能をコメントアウトで殺すだけにする。
- 不明な配置物をその場で削除する。

## 関連
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [IslandAndProjectSettings](IslandAndProjectSettings.md)
