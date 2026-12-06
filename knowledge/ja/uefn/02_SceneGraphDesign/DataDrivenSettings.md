# データ駆動の設定（設定 entity / JSON 文字列 / 節目テーブル）

> 要約: 数値設定を「各 component の @editable」「共有の設定 entity」「JSON 文字列 @editable（CSV から生成）」の 3 口で受け、読む側は 1 つの取得関数で切り替える。難易度などの長いテーブルは節目だけ定義して補間する。
> 対象: UEFN v43.12 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した。節 5・6 だけは節ごとの印を見る）

## 問題 / 背景
- 子 component の @editable は外から一括で書き換えられない。
- 99 ラウンド分などの値を手打ちすると調整できない。
- アセット参照は JSON に書けない。

## 解決策

### 1. 3 口の設定と読み取りの統一
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 共有の設定 component（自作）。設定 entity に付ける
settings_component<public> := class<final_super>(component):
    @editable
    SpawnInterval<public>:float = 1.0

spawn_timing_component<public> := class<final_super>(component):
    @editable
    SettingsEntity:?entity = false

    @editable
    SpawnInterval:float = 2.0

    GetSettings()<decides><transacts>:settings_component =
        SettingsEntity?.GetComponent[settings_component]

    GetSpawnInterval():float =
        if (S := GetSettings[]) then S.SpawnInterval else SpawnInterval   # 丸ごと切替

    # 呼ぶ側: 読むたびに取得関数を通す
    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(GetSpawnInterval())
```
（型チェック済み・v44.00）
- 参照があるのに取れないときは黙って落とさずログ。
- 一括設定は「読む側の切り替え」で適用する。

### 2. JSON 文字列 @editable
- 標準の `/UnrealEngine.com/JSON` で `Parse[]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]`（失敗なら `1.0 * AsInt[]`）を失敗コンテキストでつなぐ。
- v44.00 時点（確認は v43.12）では真偽値の取り出しが無いので、logic は 0/1 で持つ。範囲外は Minimum に丸め。
- Verse 文字列内の `{` `}` は補間になるので `\{` `\}` でエスケープ。
- 読み込みは `<transacts>` 内なので Print はレポートに溜めて最後に出す。
- アセット参照はキー名 → 子 entity の対応 component で引く。不整合なら設定を採用せず子の設定で動かす（理由を Print）。
- 外部ツール側: セクション付き CSV → 型・範囲検査（`@editable_number` の範囲と揃える）→ JSON → MCP で書き込み。空セルは書かず Verse / プレハブ既定値のまま。

### 3. 節目（キーフレーム）＋線形補間
- `Points`（RoundNumber 付きの節目）の前後を探し、数値（総数・間隔・同時数）は `Lerp`。
- 出現種類の構成比（重み）は補間せず直近の節目を使う（「ラウンド 20 から大型が混ざる」を節目追加だけで表現）。
- 配列の昇順を仮定せず順序非依存で走査。重みが空・全 0 の節目は誤配置として無視。
- 取得関数は `<decides>` にし、意味のない既定クラスを返さない。
- 重みは確率なので上限を保証できない。「序盤は 1 体まで」は種類別 MaxCount で抽選から外す。

### 4. 設定の検証は全件・種類別に列挙
初期化時に `validation_error(Entity, Kind)` を不備ごとに積み、すべて Print。ID 重複は両方とも登録から外し（無関係な正常 ID は使える）、形式の崩れた ID は候補（「"Group.Item" では？」）も示す。処理自体は止めない。

### 5. 条件が「すべて満たす」しか書けないときは、ルールを分けて同じ契機・同じ印に結ぶ（片側だけ確認: コード読解・MCP の読み戻し）
- ルールの条件が AND しか書けないとき、ルールを複数に分けて同じ契機（イベントの発火元）と同じ印に結び、印があれば他のルールを抑止する形で OR を表現できる。
- ルールの設定（起動条件・ソース・必須／禁止の保存 ID・有効フラグ）は MCP で読み返して検証する。初めて満たしたときに「済み」の印を報告して保存し、保存済み ID を条件にして重複付与を避ける。
- 数え方は「初回／2 回目以降」「再入場」などの時期ごとに変わるので、時期の表を作ってから設計する。

### 6. 数ではなく「出来事」で発火させ、名前に数字を入れない（片側だけ確認: コード読解）
- 実績・分析・報酬のルールは「達成した」という出来事で発火させ、数の条件を持たせない。目標値は 1 つの `@editable` だけが持つ（[SingleSourceOfTruth](SingleSourceOfTruth.md) の 5）。

## アンチパターン
- 一部の項目だけ設定 entity から読み、残りを各 component から読む（どこが効いているか分からない）。
- 範囲チェックを Verse と外部ツールで別々に持つ。

## 関連
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [EditableDesign](EditableDesign.md)
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
