# 同じ基底の component を 1 つの entity に複数付けるとき（実行時は付く・エディタでは付かない。設計は Action ごとに entity を分ける）

> 要約: v43.00 の実行時は、同じ基底（`<final_super>` 系統）から派生した component 2 つを Verse の `AddComponents` で 1 つの entity に付けられた。エディタ・MCP の AddComponent は「1 つの型につき 1 つ（サブクラスを含む）」で拒否する。レベルに置く構成と基底型での検索を単純に保つため、設計は「1 entity に同じ系統は 1 つ」「Action ごとに entity を分ける」を基本にする。component は**作ったときの entity にだけ**足す。別の entity への付け替えは、v44.00 ではエラーログ（`LogEntity: Error`）が出るだけだが、将来の版で禁止されると v44.00 のリリースノートで告知されている。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- **実行時（Verse の `AddComponents`）は 2 つとも付く。** 同じ基底から派生した component 2 つを 1 つの entity に `AddComponents` すると、派生側に `<final_super>` があってもなくても 2 つとも付いた（`GetComponents()` の数 = 2。片側だけ確認（v43.00））。試したのは中身の無い自作 component だけ。mesh / light などの標準 component で同じかは未検証。
- **エディタ・MCP では付かない。** エディタや MCP で同じ基底の派生を同じ entity に 2 つ付けると `Could not attach component` になった（片側だけ確認（v43.00））。v43.12 までの MCP の `EntityToolset` の説明も「1 つの型につき 1 つ（サブクラスを含む）」としている。レベルに置く構成はこの制限を受ける。
- 基底は `class<final_super>(component)` でなければならない。component を直接継承するクラスに `<final_super>` が無いと 3680（ビルドで確認（v43.00））。
- 同じ系統が 2 つあると、`GetComponent[基底]` で引けるのは 1 つだけになる。どちらが返るかに依存するコードになる。基底の型で引いて派生が返るかどうか自体は未検証（digest に記述が無い）。
- メッシュも 1 entity に 1 つで設計する。インタラクト判定はメッシュの衝突になるので、判定用メッシュと見た目メッシュを同じ entity に置かない。
- Verse は多重継承できないため、「条件」と「移動」の両方の性質を 1 クラスに持たせられない。
- Verse から `AddComponents` したとき、追加が許されない component は**エラーにならずスキップされる**（digest の `AddComponents` のコメント「If a component is not allowed to be added to this entity it is skipped」。v44.00 でも同じ。digest の宣言）。エディタや MCP の AddComponent はエラーを返す。

## 解決策

### 1. 1 entity = 1 Action（Kit を entity 単位で積む）
```
Feature (feature_component)
├─ Action_Timer   (timer_action_component)      ← action 派生は 1 つずつ
├─ Action_Spawn   (spawn_action_component)
└─ Action_Reward  (reward_action_component)
```
親は `Entity.FindDescendantComponents(action_base_component)` で集めて呼ぶ。音のミキサー / BGM を重ねたい場合も子 entity を分ける。
- 実行時なら同じ entity に 2 つ付けられるが、エディタで同じ構成を置けない・基底型の `GetComponent` で 1 つしか引けない、の 2 点でこの形を崩さない。

- 例（能力の仕組み）: 能力の基底 `ability_component<abstract><final_super>(component)` から dash / heal / spawn_fx を派生させ、1 つのアイテム entity に 2 つ目を MCP の AddComponent で付けると「Could not attach component」になった。能力は「1 能力 = 1 子 entity」としてアイテムの子に並べ、発動側はルートと直下の子から `GetComponent[ability_component]` で集める。prefab 化（CreatePrefabFromEntities）でも子ごと入る。子 entity の名前がそのまま CSV の列名になるので、データの単位としても安定する（[05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md) の 7）。

### 2. 並べて置きたい役割は別の基底にする
同じ entity に共存させたい役割（例: 条件と移動）は、それぞれ `component` を直接継承した別系統の基底（`class<final_super>(component)`）にする。互いの継承ツリーを入れ子にしない。こうすればエディタでも同じ entity に置ける。

### 2b. 派生クラスに `<final_super>` を付けるかどうか
- 実行時は、派生側の `<final_super>` の有無で結果は変わらなかった（どちらも 2 つ付く。片側だけ確認（v43.00））。数の制限には使えない。
- `<final_super>` が要るのは component を直接継承する基底だけ（無いと 3680）。派生には付けても付けなくてもよい。
- 「1 entity に 1 つ」を守らせたいなら、型ではなく 3 のコメントと 5 の確認で守る。

### 3. 「1 entity に 1 つまで」をクラス頭コメントに書く
プレイヤー付属 view の派生、移動体の派生、ターゲットの派生、アイテム保持判定の派生など、位置や状態を取り合う系統は基底のコメントに「派生どうしは 1 entity に 1 つまで」と明記する（配置者がレベルの木を組むときの誤配置を防ぐ。実行時には止まらないので、コメントが唯一の歯止めになる）。

### 4. メッシュは 1 entity 1 つ
見た目メッシュを親に持たせたら、判定用メッシュは子 entity に分ける（または外す）。

### 5. 追加したら付いたかを確かめる
`AddComponents` の後に `GetComponent[T]` で付いたかを確認し、失敗なら Print する（黙ってスキップされる可能性に備える）。同じ系統を 2 つ付けない前提なら、付ける前に `GetComponent[基底]` が失敗することも確かめる。

### 6. component は作ったときの entity にだけ足す（別の entity へ移さない）
- v44.00 の digest の `AddComponents` の説明: 「component は、作ったときの entity にだけ足すこと。別の entity に足すのはサポート外で、当てにしてはいけない」（digest の宣言）。
- v44.00 のリリースノートによると、component の付け替え（構築した entity 以外への `AddComponents`、entity 間の移動）は、44.00 ではログに `LogEntity: Error` が出るだけで動作は止めず、将来の版で禁止されると告知されている（公式ドキュメント）。`RemoveFromEntity()` で先に外してから別の entity へ足す形も「entity 間の移動」に当たる。
- v43.00 では、`RemoveFromEntity()` で外した component を別の entity に `AddComponents` でき、警告・エラーのログは出なかった（片側だけ確認（v43.00））。
- したがって、別の entity に同じ機能を持たせたいときは**付け先用に新しく作る**。`xxx_component{Entity := 付け先}` で作り、`Entity :=` と AddComponents の呼び先を食い違わせない。
- 既存のコードに付け替えが残っていないかは、実行ログの `LogEntity: Error` と、`RemoveFromEntity()` の後に別の entity へ `AddComponents` している箇所の grep で探す。

```verse
# 断片
# 推奨: 同じ型を付け先 entity 用に新しく作る
NewMesh := my_mesh_component{Entity := Other}
Other.AddComponents(array{NewMesh})
# 使わない（44.00 ではエラーログ、将来は禁止）: Old.RemoveFromEntity(); Other.AddComponents(array{Old})
```

## アンチパターン
- 実行時に付いたからといって、同じ基底の派生を 1 つの entity に 2 つ付ける構成にする（エディタで再現できず、`GetComponent[基底]` がどちらを返すかに依存する）。
- 派生側の `<final_super>` で「1 entity に 1 つ」を保証できると考える（実行時は保証されない）。
- 条件基底を action 基底の派生として作る。
- 外した component を別の entity へ付け直す前提で設計する（44.00 ではエラーログ、将来は禁止）。

## 関連
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/CsvToLevelDataPipeline](../05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)
