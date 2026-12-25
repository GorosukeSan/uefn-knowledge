# MCP で設定できる @editable の設計（デバイス参照・配列・入れ子の回避）

> 要約: AIやスクリプトにMCPで値を入れさせたいのに、配列や入れ子の`@editable`に値が入らない、とならないための型の選び方を紹介します。
> 対象: UEFN v43.00

MCPで値を流し込む前提のVerse componentやデバイスは、`@editable`の型を「MCPで書ける形」に寄せておくのがオススメです。どうしても書けない型を使う場合は、エディタ作業として残す手順を最初から用意しておきます。

このページの`SetComponentProperty`はv43.xの手順です。v44.00の一覧には無く、componentを`ObjectToolset`の`instance`に渡して書きます（[MCPでできること / できないこと](McpCapabilityMatrix.md)）。

## 書きにくい型

v43.00で書けない、または書き方に注意が要る`@editable`は次の通りです。型ごとの一覧は[@editableの型ごとのMCP書き込み可否](McpEditableTypeMatrix.md)にまとめています。

- 配列: アセットの配列（`[]material` / `[]texture`）、デバイスの配列（`[]audio_player_device`）、Verseクラスインスタンスの配列（`[]some_verse_class`）は1要素も入りません。entityの配列（`[]entity`）は書けます。
- 抽象型のデバイス参照（`?creative_device_base`）: 「holds no instance」となって書けません。`?audio_player_device`のような具体型なら、optionでも書けます。
- 入れ子の`@editable`設定クラス: `SetComponentProperty`はエラーも出ずに無視します。サブオブジェクトに`ObjectToolset.SetProperties`を使いましょう。
- `tag_component`のタグ。

ちなみに、未設定のアセット参照やデバイス参照は、ラッパーがなくても`SetComponentProperty`にrefPathを渡せば入ります。v42にあった制約は解消されています。

### 1. デバイス参照は「非option・デフォルト値付き・1フィールド1台」

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Devices }

my_component<public> := class<final_super>(component):
    # MCP で savedActor を書ける形: 非 option + デフォルト値
    @editable
    Target<public>:audio_player_device = audio_player_device{}

    # 複数台は配列にせず個別フィールドを並べ、コード側で配列化
    @editable
    Reference01<public>:audio_player_device = audio_player_device{}

    @editable
    Reference02<public>:audio_player_device = audio_player_device{}

    # 呼ぶ側（OnBeginSimulation など）はこの関数から配列として受け取る
    GetReferences<public>()<transacts>:[]audio_player_device =
        array{Reference01, Reference02}
```
（型チェック済み・v44.00）

音を鳴らすデバイスを参照するcomponentです。`Target`のように、optionにせずデフォルト値を付けて、1つのフィールドに1台を入れる形にしています。

書き込むときは、`SetComponentProperty`に`{"refPath":"<アクターパス>"}`を渡します。ラッパー（`__verse_0x<hash>_<Field>`または`<型>_0`）が自動で作られて、`savedActor`に入ります。一度もエディタで設定していないフィールドでも書けます。

`?audio_player_device`のようなoptionの具体型も同じ方法で書けますが、`?creative_device_base`のような抽象型は書けません。

複数台を配列にしないのは、デバイスの配列がMCPで書けないからです。`Reference01`と`Reference02`を別々に並べておいて、呼ぶ側は`GetReferences`から配列として受け取ります。

### 2. デバイスの参照を設定しなくてよい設計にする

そもそも`@editable`で参照しない方法もあります。デバイスにVerseタグを付けて、実行時にタグで探せば、MCPでもエディタでも参照の設定は要りません。デバイスを1つだけ持つ形にするのも手です。

### 3. インスタンス配列の代わり

配列にしたくなる場面は、次のように置き換えられます。

| やりたいこと | MCPで書ける代わりの形 |
|---|---|
| 種類の列挙 | enum / プリセットenum（「リストが空ならプリセットを使う」） |
| IDの列挙 | 文字列（`id_component.ID`など） |
| 順番のあるリスト | 子entity＋component（1要素 = 1 entity、`Order`フィールド） |
| 色・数値のリスト | 1値ずつの`@editable`を並べる |
| 数値設定一式 | double / bool / intに寄せる、またはJSON文字列の`@editable`（[スプレッドシート（CSV）→ JSON → レベル反映パイプライン](CsvToLevelDataPipeline.md)） |

### 4. コードデフォルト値 ＋ @editableのマージ（エディタ優先）

入力アクションのように、MCPで設定できない配列はどうするかという話です。

```verse
@editable
InputActions:[]input_action = array{}

CodeInputActions:[]input_action = array{ input_action{Key := key_type.Jump}, input_action{Key := key_type.Crouch} }

GetActions()<transacts>:[]input_action =
    var Result:[]input_action = InputActions
    for (C : CodeInputActions, not HasKey[InputActions, C.Key]):
        set Result += array{C}
    Result
```

Verseのコードにデフォルト値を書いておき、同じキーが`@editable`側にあれば、そちらを優先します。こうしておくと、エディタで差し替えることもできます。`input_action` / `key_type` / `HasKey`は一般的な名前にしているので、キーが同じかの判定はプロジェクトの型に合わせてください。

### 5. 入れ子の設定クラスはサブオブジェクトから書く

`class<concrete>`の設定クラスを`@editable Settings:my_settings = my_settings{}`で持つと、`SetComponentProperty`では書けず、エラーも出ません。`GetComponentProperty`で得たサブオブジェクトに、`ObjectToolset.SetProperties`を使います。

手順が1段増えるので、頻繁に自動で入れる値はcomponentの直下に置くほうが扱いやすいです。ただ、直下の値をSettingsに移すと、レベルやprefabで上書きしていた値がデフォルト値に戻るので注意してください。

### 6. 書けない値は「エディタ作業リスト」を出力する

自動化スクリプトは、書けなかった値を「どのentityの何に何を入れるか」の一覧として出すようにします。再実行したときに値が入っていれば一覧から消える、何度実行しても大丈夫なチェックリストにしましょう。

アニメなどのアセット参照は、optionではなく初期値なしにします。ただ、未設定のままだと検証でUninitialized propertyとなってセッションを更新できないので、この点も一覧に書いておきます。

### 7. 既存プロジェクトでMCPから設定しにくい欄を減らす

`@editable`を全部洗い出して、MCPで入れにくい欄を拾います。Verseクラスやアセットの配列、デバイスの配列、数値や文字の配列です。方針は「配列は1要素 = 1子entity＋component」「デバイスの配列はタグで探す」で、今の配置値をMCPで読んでから移します。

置いてある値は、配置側ではなくprefab側が持っていることがあります。過去の値は、古いリビジョンから取り出して戻せます。

Verseクラスの配列を持つ設定一式を別の場所にもう1つ作りたいときは、値をMCPで写そうとせず、**entityを子の階層ごと複製して、位置をずらしましょう**。中の参照は複製側へ付け替わるので、外への参照だけ直せば大丈夫です。ワールド全体からタグで探すデバイスは、場所ごとのタグと番号の欄で分けます。

`@editable`を変えたり消したりする前には、MCPで配置値を読んでください。読まれていない欄や、デフォルト値のままの欄は消して大丈夫です。

## やりがちな失敗

自動化する前提のcomponentに、`[]my_class`や`?device`の`@editable`を足してしまうことがあります。「`@editable`は非option、配列は子entity」をルールにして、lintで数えましょう。

`SetComponentProperty`がエラーを返さなかったことを「書けた」とみなすのも危険です。入れ子クラスはエラーも出ずに無視されます。また、コードのデフォルト値だけにして、エディタで差し替える方法を消さないようにしましょう。

## 関連
- [@editableの型ごとのMCP書き込み可否](McpEditableTypeMatrix.md)
- [スプレッドシート（CSV）→ JSON → レベル反映パイプライン](CsvToLevelDataPipeline.md)
- [レベルに置いた`@editable`の実際の値を洗い出して、使われない設定・機能を外す](EditableValueSurveyAndRemoval.md)
