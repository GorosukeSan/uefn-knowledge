# experimental / 廃止 API をコードとレベルから外す手順

> 要約: experimental や epic_internal になった API を使えなくなったとき、配置済みの component を壊さずに外す手順。digest の `@experimental` を機械的に突き合わせ、クラスと `@editable` は残して中身だけコメントアウトし、prefab 由来の entity は prefab 本体から消し、アセット側はコードの巻き戻しの対象外なので Content の外にバックアップする。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- experimental の機能は公開をブロックする（本番の経路に Scene Graph カメラがあると公開できない）。v43.10 では Scene Graph カメラの `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` が `epic_internal`（3593）、`AddModifier` の引数が `modifier(camera_state)` 1 つに変わった（3509）。
- クラス本体を消すと、レベルに置いた component が保存時に配置から外れる（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) の 1）。

## 解決策

### 1. 使用箇所は digest から機械的に洗い出す
- 最新の API 一覧（digest）の `@experimental` 宣言を抽出し、全 `.verse` と突き合わせる。同名の自作変数との誤検出を除く。
- digest にない名前は、近い実在の名前に読み替える（例: 依頼の「定点カメラデバイス」は digest では `gameplay_camera_fixed_point_device` / `gameplay_camera_orbit_device`）。読み替えは記録に書く。

### 2. クラス・`@editable`・enum は消さず、中身だけコメントアウトする
- API を呼ぶ部分だけをコメントアウトし、使われなくなったときは `Print` で「無効」と知らせる。後から grep で戻せるよう印を付ける。
- クラス・フィールド・enum を残す理由は、レベルに置いた配置が外れないこと。参照切れで検証が落ちるおそれがある場合も同じ。
- 実体が無いことをレベルで確かめた別作業のときに限り、後でクラスを消す。確認は「レベルの全 entity と全 prefab に該当 component が 0 件」（MCP の `FindEntities` / `GetComponents` と、エディタ Python のクラス数え）。
- 使う側を `using` ごとコメントアウトするのが、呼び出し側まで含めた直し方。実験機能を使う処理を 1 つの分岐に閉じ込めておくと、既定の方式の側は無傷で動く。

### 3. MCP はオフにした機能のクラスを操作できない
- experimental をオフにすると、該当クラスの `RemoveComponent` は `excluded by the project's class filter` で拒否される。editor Python で除去し、`ApplyPrefabEdits` でレベル配置へ反映し、パッケージを保存する。
- `pythonExperimental` をオフにすると MCP の Python 自体が止まる。オンのまま残す。
- 設定ファイル（`.uefnproject`）の experimental のフラグを変えたあと、項目が消えて見えることがある。オフの状態でのビルド成功を別に確かめる（フラグ変更前の初回ビルドは、オフの状態の検証にならない）。

### 4. prefab 由来の entity は prefab 本体から消す
- レベルに置いた Camera entity が prefab 由来のとき、個別に消しても戻る。prefab 本体から削除して配置先へ反映する。保存前に、ロック確認 → ビルド確認 → 対象パッケージだけ保存 → 読み戻し。
- 定点カメラは、元の Camera entity と同じ位置・角度・FOV（ラジアン換算込み）にデバイスを移してから Camera entity を外す。

### 5. アセット側の変更はコードの巻き戻しで戻らない
- 「後で巻き戻して戻す」前提でも、prefab・外部アクタなどのアセットの変更は Verse の巻き戻しで戻らない。元のファイルをフォルダ構成のまま `_Backup/<名前>/`（**Content の外**。パッケージ対象外）に保存し、`files.txt` を付ける。コードの巻き戻しとアセットの復元は両方そろえる。
- 巻き戻しは「選んだ時点以降」の変更を全部消す。排除より後に入れた無関係の修正（セーブ変数の修正、キー割り当て）も一緒に消える。残したい修正があるなら、巻き戻さず印を付けた箇所だけを戻す方式にする。
- 大きな削除（飛び方の別実装、Orbit 関連の多数のパッケージ）は、`backup/<名前_日付>` に退避してから消す。方針を覆されたら旧版も退避し、変更履歴に「戻した」項を追記する。

### 6. 関連の確認
- 流用した部品は元の用途専用の設定を引き継ぐので、流用時にその設定を洗い直す。
- モジュール直下の `weak_map(player, …)` は永続データになる（experimental の排除作業のついでに見つかった。公開前に検出する）。

## アンチパターン
- 使えなくなったクラス・`@editable` をまとめて削除する。
- experimental の排除と、無関係な修正を同じ巻き戻しの範囲に入れる。
- アセットの変更をバックアップせずに「コードを巻き戻せば戻る」と考える。

## 関連
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)（移行・削除の一般原則）
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)（class filter）
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)（43.10 のカメラ API の変更そのもの）
