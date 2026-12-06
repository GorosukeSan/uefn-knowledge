# MCP で設定できる @editable の設計（デバイス参照・配列・入れ子の回避）

> 要約: AI や自動化スクリプトが MCP で値を流し込む前提の Verse component / デバイスでは、@editable の型を「MCP で書ける形」に寄せる。書けない型を使うなら、エディタ作業として残す手順を最初から用意する。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（型ごとの実測は [McpEditableTypeMatrix](McpEditableTypeMatrix.md)）

## 問題 / 背景
- v44.00 では `SetComponentProperty` が一覧に無い。型ごとの結果は `ObjectToolset` 経由で確かめ直す（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。このページの `SetComponentProperty` の記述は v43.x の手順。
MCP（v43.00）で書けない、または書き方に注意が要る @editable（型ごとの一覧の正本は [McpEditableTypeMatrix](McpEditableTypeMatrix.md)）:
- 配列: アセットの配列（`[]material` / `[]texture`）、デバイスの配列（`[]audio_player_device`）、Verse クラスインスタンスの配列（`[]some_verse_class`）は 1 要素も入らない。entity の配列（`[]entity`）は書ける。
- 抽象型のデバイス参照（`?creative_device_base`）: 「holds no instance」で書けない。具体型（`?audio_player_device` など）なら option でも書ける。
- 入れ子の @editable 設定クラス: `SetComponentProperty` は黙って無視する。サブオブジェクトに `ObjectToolset.SetProperties` を使う。
- `tag_component` のタグ。
- 片側だけ確認（v43.00 エディタ）: 未設定のアセット参照・デバイス参照は、ラッパーが無くても `SetComponentProperty` に refPath を渡せば入る（v42 の制約は解消）。

## 解決策

### 1. デバイス参照は「非 option・既定値付き・1 フィールド 1 台」
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Devices }

my_component<public> := class<final_super>(component):
    # MCP で savedActor を書ける形: 非 option + 既定値
    @editable
    Target<public>:audio_player_device = audio_player_device{}

    # 複数台は配列にせず個別フィールドを並べ、コード側で配列化
    @editable
    Reference01<public>:audio_player_device = audio_player_device{}

    @editable
    Reference02<public>:audio_player_device = audio_player_device{}

    # 呼ぶ側（OnBeginSimulation など）はこの入口から配列として受け取る
    GetReferences<public>()<transacts>:[]audio_player_device =
        array{Reference01, Reference02}
```
（型チェック済み・v44.00）
- 書き込み: `SetComponentProperty` に `{"refPath":"<アクタパス>"}` を渡す。ラッパー（`__verse_0x<hash>_<Field>` または `<型>_0`）が自動で作られ、`savedActor` に入る。一度もエディタで設定していないフィールドでも書けた（片側だけ確認（v43.00 エディタ））。
- option の具体型（`?audio_player_device`）も同じ方法で書ける。抽象型（`?creative_device_base`）は書けない。
- 複数台を配列にしない理由は残る（デバイスの配列は MCP で書けない）。

### 2. デバイスが取れなくてよい設計にする
- デバイスに Verse タグを付け、実行時にタグで探す。MCP でもエディタでも配線不要。
- 単体デバイスを 1 つだけ持つ形にする。

### 3. インスタンス配列の代わり
| やりたいこと | MCP で書ける代替 |
|---|---|
| 種類の列挙 | enum / プリセット enum（「リストが空ならプリセットを使う」） |
| ID の列挙 | 文字列（`id_component.ID` など） |
| 順序付きリスト | 子 entity ＋ component（1 要素 = 1 entity、`Order` フィールド） |
| 色・数値のリスト | 1 値ずつの @editable スカラーを並べる |
| 数値設定一式 | double / bool / int に寄せる、または JSON 文字列の @editable（[CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)） |

### 4. コード既定値 ＋ @editable のマージ（エディタ優先）
MCP で設定できない配列（入力アクションなど）は Verse コードに既定値として書き、同じキーが @editable 側にあればそちらを優先する。エディタでの差し替え口は残る。
```verse
# 断片
@editable
InputActions:[]input_action = array{}

CodeInputActions:[]input_action = array{ input_action{Key := key_type.Jump}, input_action{Key := key_type.Crouch} }

GetActions()<transacts>:[]input_action =
    var Result:[]input_action = InputActions
    for (C : CodeInputActions, not HasKey[InputActions, C.Key]):
        set Result += array{C}
    Result
```
（`input_action` / `key_type` / `HasKey` は一般名。キーの同一判定はプロジェクトの型に合わせる）

### 5. 入れ子の設定クラスはサブオブジェクト経由で書く
- `class<concrete>` の設定クラスを `@editable Settings:my_settings = my_settings{}` で持つと、`SetComponentProperty` では書けない（エラーも出ない）。`GetComponentProperty` で得たサブオブジェクトに `ObjectToolset.SetProperties` を使う。手順が 1 段増えるので、頻繁に自動投入する値は component 直下に置く方が扱いやすい。
- 直下の値を Settings に移すと、レベルや prefab で上書きしていた値が既定値に戻る点にも注意。

### 6. 書けない値は「エディタ作業リスト」を出力する
- 自動化スクリプトは、書けなかった値を「どの entity の何に何を入れるか」の一覧として出す。再実行時に入っていれば一覧から消える＝冪等なチェックリストにする。
- アセット参照（アニメ等）は option でなく初期値なしにするが、未設定のままだと検証で Uninitialized property となりセッション更新できない点も一覧に書く。

### 7. 既存プロジェクトで MCP から設定しにくい欄を減らす（片側だけ確認（v43.10））
- `@editable` を全部洗い出すと、MCP で入れにくいのは Verse クラス・アセットの配列、デバイスの配列、entity の配列、数値・文字の配列だった。方針は「配列は 1 要素 = 1 子 entity ＋ component」「デバイスの配列はタグで探す」で、今の配置値を MCP で読んでから移す。
- 置き値はプレハブ側が持っていることがある（配置側ではなく）。過去の値はリビジョン管理の旧版から取り出して戻せる。
- Verse クラスの配列を持つ設定の塊を別の場所にもう 1 つ作るときは、値を MCP で写そうとせず、**entity の木ごと複製して位置をずらす**。中の参照は複製側へ付け替わり、外への参照だけ付け直せば済む。ワールド全体からタグで探すデバイスは、場所ごとのタグと番号の欄で分ける。
- `@editable` を変える・消す前に、MCP で配置値を読む。読まれていない欄・既定値のままの欄は消してよい。

## アンチパターン
- 自動化前提の component に `[]my_class` や `?device` の @editable を足す。**自動生成のコードはこの形に流れやすい**（未検証）。「@editable は非 option・配列は子 entity」を規約にし、lint で数える。
- `SetComponentProperty` がエラーを返さなかったことを「書けた」とみなす（入れ子クラスは黙って無視される）。
- コード既定値だけにしてエディタでの差し替え口を消す。

## 関連
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md)
