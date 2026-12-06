# component の廃止・撤去・未使用判定（クラスを残す、外す順序、棚卸し）

> 要約: 配置済みの component は、クラスや @editable を消すと保存時にレベルから外れる。使えなくなった機能は「クラスと欄を残して中身だけ無効化」し、実際に消すのは「レベルから外す → 保存 → クラスを消す」の順で別作業にする。未使用かどうかは MCP の現在値・.uasset・外部データの 3 方向で確かめる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- component のクラス本体や `@editable`・enum を消すと、レベルや prefab に置いた component が保存時に配置から外れる。消えるか残るかが一定しない。
- experimental API の廃止や非推奨で、中身が使えなくなった component が出る。例: v43.10 でカメラの modifier が `epic_internal` になった。v44.00 で `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` や `fort_skydive_component` の旧速度フィールドが削除された（いずれも digest の宣言）。
- v44.00 の MCP では entity / prefab の操作が `EntityEditor.SceneGraphEditorSubsystem` に移った（`AddComponent` / `RemoveComponent` / `ListEntities` / `GetComponents` / `ApplyPrefabEdits` など。ツール一覧で確認。片側だけ確認（v44.00））。v43.12 までは `ValkyrieToolset.EntityToolset`（`FindEntities` / `GetComponentProperty` など）と `ValkyrieToolset.PrefabToolset` だった。下の手順に出る旧名は、新しいツールセットに読み替える。旧 `FindEntities` は `ListEntities`、component のプロパティの読み書き（旧 `GetComponentProperty` / `SetComponentProperty`）は `EditorToolset.ObjectToolset` の `GetProperties` / `SetProperties`（values は JSON 文字列）になる（詳しくは [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)）。
- 「オフのまま置いてある機能」を消したいが、どこから参照されているかを 1 方向の調査だけで決めると、レベルを壊す。

## 解決策

### 1. 使えなくなった機能は「クラスと欄を残して中身だけ無効化」する
- クラス・フィールド・`@editable`・enum は残し、API を呼ぶ部分だけコメントアウトする。モードを選んだときに Print で「無効」と知らせる。配置済みの component が保存時に外れず、将来戻せる。
- experimental の洗い出しは、digest の `@experimental` 宣言と全 `.verse` の突き合わせで機械的に行う。同名の自作変数との誤検出を除く。`using` ごとコメントアウトすると呼び出し側まで含めて直せる。
- 後で消す整理は別作業にする。レベルと prefab から実体が無いことを MCP で確かめてからクラスを消す（下の 2）。
- 参照が切れて検証が落ちるおそれがあるものも、同じ理由で残す。
- experimental を切った状態では、MCP の `RemoveComponent` が該当クラスを「class filter で除外」と拒否した。エディタ内 Python で除去し、`ApplyPrefabEdits` とパッケージ保存まで行った（片側だけ確認）。
- 戻す前提で一時的に排除するときは、アセット側の変更（prefab など）は Verse の巻き戻しで戻らない。Content の外にバックアップを置く（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)）。

### 2. 実際に消す順序
1. レベルの entity から、その component を MCP で外す。
2. 変更したパッケージだけ保存し、読み戻す。
3. 最後にクラスを消す。
- `Enabled=false` のまま付いている component のクラスだけ消すと、配置が壊れる。
- prefab 由来の entity は、レベル上で個別に消しても戻る。prefab 本体から消して配置先へ反映する。インスタンスだけの上書きは消えるので、prefab 本体へ寄せる。
- entity を消すときは、消した entity を指している参照がレベルの別の場所に残っていないか全域を走査する。例: 消した親 entity の Volume を指す「状態の区画」用の自作 component が別 entity に残っていた。見つけた component だけ外す。
- ルート entity の削除は、自身のパッケージとレベル側の両方が dirty になる。両方を保存し、更新時刻と内容で確かめる。テストで汚した受け箱 entity は保存しない。

### 3. `abstract` にしたクラスは、配置済みの entity から MCP で外せない
- 配置済みの component クラスを `abstract` に変えると、MCP が「The component class ... is abstract」と拒否した（v43.12 までの `EntityToolset` で確認。片側だけ確認）。基底を抽象にして派生を作る設計変更では、entity を作り直す（子 entity を削除して再作成、参照を書き直して読み戻す。umap が汚れないか確認）。
- 配置前に設計を決めるほうが安い。手順は [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md) の 9 と [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md) の 6。

### 4. 未使用かどうかは 3 方向で確かめる（`@editable` のトグル棚卸し）
`@editable ...:logic = 既定` のようなトグルが「どこでもオフ」と言えるのは、次の 3 つが揃ったときだけ。
1. レベル上の全 entity の現在値を MCP で読む（entity を再帰で列挙 → component 一覧 → プロパティ読み取り）。
2. `.uasset` / `.umap` を走査する。`__verse_0x<hash>_<名前>` は既定値から変えた欄だけに現れる。上書きの無い `@editable` は、消しても名前を変えても失われない。
3. CSV / JSON / Python が書く欄を調べる（そこにだけ現れるトグルがある）。
- 実行時に出す prefab に同じ component が無いかも確かめる。
- MCP の走査は見落とす: `@editable` の中に入れ子で置かれた Verse インスタンス（入力アクションの中の入力キーなど）、外部オブジェクト内の component。未使用クラスの削除前の調査でこれらを見落とし、レベルを壊した例がある。エディタの全オブジェクトを走査するか、アセットの中身を検索する。
- 結果は分類して扱う: component 全体がオフのもの、機能の一部がオフのもの、方式の切り替え、デバッグ用。外す順は「Verse の参照が無いもの → 一部あるもの」。判断が割れるもの（旧設計の残り）は消さずに質問する。
- prefab に埋め込まれたアセット（アニメーションなど）は、MCP で別の component に移すと失う恐れがある。移すなら「読む → 付ける → 読み戻す → 保存して保存ファイルも確認」の順で、ロックを事前に確かめる。未検証。
- 設計: オフにできる機能は、使う側の component に積まず別の component に分ける。付いていなければ既定値／機能オフで動くようにすると、付ける・付けないで選べる。

### 5. 削除候補表に書く 5 点
外す前に、component ごとに「付いている entity のパス」「コード上の無効化フラグ」「ほかの Verse からの参照」「外したとき困るか」「外し方（entity ごと／component だけ／子の装置を残すか）」を表にする。アセット（mesh → anim → material → texture の順）を消すときは、1 個ずつ参照元を確認して消し、全体の依存先に消した物が無いことを後で確かめて控えを残す。

## アンチパターン
- 配置済みのクラスを、レベルから外す前に消す。
- レベルの entity に付いた component だけを調べて「未使用」と判断する（入れ子のインスタンス・外部オブジェクト・CSV 経由の書き込みを見落とす）。
- 配置済みの component を `abstract` に変えてから、MCP で外そうとする。
- prefab 由来の entity をレベル側で個別に消す。

## 関連
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
