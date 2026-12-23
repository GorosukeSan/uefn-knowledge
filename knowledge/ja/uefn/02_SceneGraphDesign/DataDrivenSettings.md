# データ駆動の設定（設定 entity / JSON 文字列 / 節目テーブル）

> 要約: 99ラウンド分の数値を手打ちして調整できなくなった、子componentの値を一括で変えたい、という場合の設定の持ち方を紹介します。
> 対象: UEFN v43.12 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した。節 5・6 だけは「確認したこと」を見る）

子componentの`@editable`は、外から一括で書き換えられません。99ラウンド分の値などを手打ちすると調整できなくなりますし、アセット参照はJSONに書けません。

そこで数値の設定は、3つの口で受けられるようにします。各componentの`@editable`、共有の設定entity、CSVから作るJSON文字列の`@editable`です。読む側は、1つの取得関数で切り替えます。

## 設定の持ち方

### 1. 3つの口を1つの取得関数で読む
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

設定entityが指定されていればその値を、なければ自分の`@editable`を使う形です。参照があるのに取れないときは、黙って落とさずにログを出します。一括設定は「読む側の切り替え」で反映します。

### 2. JSON文字列の@editable
標準の`/UnrealEngine.com/JSON`を使い、`Parse[]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]`（失敗なら`1.0 * AsInt[]`）を失敗コンテキストでつなぎます。

真偽値の取り出しはないので、`logic`は0/1で持ちます（v44.00の時点。確認はv43.12です）。範囲外の値はMinimumに丸めます。

Verseの文字列内の`{` `}`は補間になるため、`\{` `\}`でエスケープしてください。読み込みは`<transacts>`の中なので、Printはレポートに溜めておいて最後に出します。

アセット参照は、キー名と子entityを対応させるcomponentで引きます。つじつまが合わなければ設定を採用せず、理由をPrintして、子の設定で動かします。

外部ツール側は、セクション付きのCSVを型と範囲で検査して、JSONにし、MCPで書き込みます。範囲は`@editable_number`の範囲とそろえてください。空のセルは書かず、Verseやプレハブの既定値のままにします。

### 3. 節目（キーフレーム）と線形補間
難易度のような長いテーブルは、節目だけを定義して間を補間します。`Points`（RoundNumber付きの節目）の前後を探して、総数・間隔・同時数のような数値は`Lerp`します。

出現する種類の構成比（重み）は補間せず、直近の節目を使います。これなら「ラウンド20から大型が混ざる」を、節目を足すだけで表せます。

配列が昇順だとは考えず、順番に依存しない形で走査してください。重みが空か全部0の節目は、置き間違いとして無視します。取得関数は`<decides>`にして、意味のない既定クラスは返さないようにします。

重みは確率なので、上限は保証できません。「序盤は1体まで」のような制限は、種類別のMaxCountで抽選から外します。

### 4. 設定の不備は全部まとめて出す
初期化のときに、不備ごとに`validation_error(Entity, Kind)`を積んで、全部Printします。

IDが重複した場合は両方とも登録から外します（無関係な正常なIDはそのまま使えます）。形式が崩れたIDには、「"Group.Item" では？」のような候補も出してあげましょう。処理自体は止めません。

### 5. 条件がANDしか書けないときは、ルールを分ける
ルールの条件がANDしか書けなくても、ORは表現できます。ルールを複数に分けて、同じ契機（イベントの発火元）と同じ印に結びます。印があれば、ほかのルールは動かないようにする形です。

起動条件・ソース・必須と禁止の保存ID・有効フラグといったルールの設定は、MCPで読み返して確かめます。初めて満たしたときに「済み」の印を報告して保存し、保存済みIDを条件にすると、二重の付与を避けられます。

数え方は「初回 / 2回目以降」「再入場」のような時期ごとに変わります。時期の表を作ってから設計するのがオススメです。

### 6. 数ではなく「出来事」で発火させる
実績・分析・報酬のルールは、「達成した」という出来事で発火させて、数の条件は持たせません。目標値を持つのは1つの`@editable`だけにして、ルールの名前にも数字を入れないでおきます（[SingleSourceOfTruth](SingleSourceOfTruth.md)の5）。

## やりがちな失敗
一部の項目だけを設定entityから読んで、残りを各componentから読むことです。どこの値が効いているのか分からなくなります。範囲チェックを、Verseと外部ツールで別々に持つのも避けましょう。

## 確認したこと
- 未検証: このページは設計パターンです。API名はv43.00のdigestの宣言と照合しています。
- 片側だけ確認（コード読解・MCPの読み戻し）: 5のルールの分け方。
- 片側だけ確認（コード読解）: 6の発火のさせ方。

## 関連
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [EditableDesign](EditableDesign.md)
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
