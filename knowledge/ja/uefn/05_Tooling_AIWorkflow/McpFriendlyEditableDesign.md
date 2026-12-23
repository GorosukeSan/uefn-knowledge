# MCP で設定できる @editable の設計（デバイス参照・配列・入れ子の回避）

> 要約: AIやスクリプトにMCPで値を入れさせたいのに、配列や入れ子の`@editable`に値が入らない、とならないための型の選び方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（型ごとの実測は [McpEditableTypeMatrix](McpEditableTypeMatrix.md)）

MCPで値を流し込む前提のVerse componentやデバイスは、`@editable`の型を「MCPで書ける形」に寄せておくのがオススメです。どうしても書けない型を使う場合は、エディタ作業として残す手順を最初から用意しておきます。

このページの`SetComponentProperty`はv43.xの手順です。v44.00の一覧には無いので、型ごとの結果は`ObjectToolset`経由で確かめ直してください（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。

## 書きにくい型

v43.00で書けない、または書き方に注意が要る`@editable`は次の通りです。型ごとの一覧は[McpEditableTypeMatrix](McpEditableTypeMatrix.md)にまとめています。

- 配列: アセットの配列（`[]material` / `[]texture`）、デバイスの配列（`[]audio_player_device`）、Verseクラスインスタンスの配列（`[]some_verse_class`）は1要素も入りません。entityの配列（`[]entity`）は書けます。
- 抽象型のデバイス参照（`?creative_device_base`）: 「holds no instance」となって書けません。`?audio_player_device`のような具体型なら、optionでも書けます。
- 入れ子の`@editable`設定クラス: `SetComponentProperty`は黙って無視します。サブオブジェクトに`ObjectToolset.SetProperties`を使いましょう。
- `tag_component`のタグ。

ちなみに、未設定のアセット参照やデバイス参照は、ラッパーがなくても`SetComponentProperty`にrefPathを渡せば入ります。v42にあった制約は解消されています。

### 1. デバイス参照は「非option・既定値付き・1フィールド1台」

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

音を鳴らすデバイスを参照するcomponentです。`Target`のように、optionにせず既定値を付けて、1つのフィールドに1台を入れる形にしています。

書き込むときは、`SetComponentProperty`に`{"refPath":"<アクタパス>"}`を渡します。ラッパー（`__verse_0x<hash>_<Field>`または`<型>_0`）が自動で作られて、`savedActor`に入ります。一度もエディタで設定していないフィールドでも書けます。

`?audio_player_device`のようなoptionの具体型も同じ方法で書けますが、`?creative_device_base`のような抽象型は書けません。

複数台を配列にしないのは、デバイスの配列がMCPで書けないからです。`Reference01`と`Reference02`を別々に並べておいて、呼ぶ側は`GetReferences`から配列として受け取ります。

### 2. デバイスが取れなくてよい設計にする

そもそも配線しない方法もあります。デバイスにVerseタグを付けて、実行時にタグで探せば、MCPでもエディタでも配線は要りません。単体のデバイスを1つだけ持つ形にするのも手です。

### 3. インスタンス配列の代わり

配列にしたくなる場面は、次のように置き換えられます。

| やりたいこと | MCPで書ける代わりの形 |
|---|---|
| 種類の列挙 | enum / プリセットenum（「リストが空ならプリセットを使う」） |
| IDの列挙 | 文字列（`id_component.ID`など） |
| 順番のあるリスト | 子entity＋component（1要素 = 1 entity、`Order`フィールド） |
| 色・数値のリスト | 1値ずつの`@editable`を並べる |
| 数値設定一式 | double / bool / intに寄せる、またはJSON文字列の`@editable`（[CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)） |

### 4. コード既定値 ＋ @editableのマージ（エディタ優先）

入力アクションのように、MCPで設定できない配列はどうするかという話です。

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

Verseのコードに既定値を書いておき、同じキーが`@editable`側にあれば、そちらを優先します。こうしておくと、エディタで差し替える口も残ります。`input_action` / `key_type` / `HasKey`は一般的な名前にしているので、キーが同じかの判定はプロジェクトの型に合わせてください。

### 5. 入れ子の設定クラスはサブオブジェクト経由で書く

`class<concrete>`の設定クラスを`@editable Settings:my_settings = my_settings{}`で持つと、`SetComponentProperty`では書けず、エラーも出ません。`GetComponentProperty`で得たサブオブジェクトに、`ObjectToolset.SetProperties`を使います。

手順が1段増えるので、頻繁に自動で入れる値はcomponentの直下に置くほうが扱いやすいです。ただ、直下の値をSettingsに移すと、レベルやprefabで上書きしていた値が既定値に戻るので注意してください。

### 6. 書けない値は「エディタ作業リスト」を出力する

自動化スクリプトは、書けなかった値を「どのentityの何に何を入れるか」の一覧として出すようにします。再実行したときに値が入っていれば一覧から消える、何度実行しても大丈夫なチェックリストにしましょう。

アニメなどのアセット参照は、optionではなく初期値なしにします。ただ、未設定のままだと検証でUninitialized propertyとなってセッションを更新できないので、この点も一覧に書いておきます。

### 7. 既存プロジェクトでMCPから設定しにくい欄を減らす

`@editable`を全部洗い出すと、MCPで入れにくいのは、Verseクラスやアセットの配列、デバイスの配列、数値や文字の配列でした。方針は「配列は1要素 = 1子entity＋component」「デバイスの配列はタグで探す」で、今の配置値をMCPで読んでから移します。

置いてある値は、配置側ではなくプレハブ側が持っていることがあります。過去の値は、リビジョン管理の古い版から取り出して戻せます。

Verseクラスの配列を持つ設定の塊を別の場所にもう1つ作りたいときは、値をMCPで写そうとせず、**entityの木ごと複製して位置をずらしましょう**。中の参照は複製側へ付け替わるので、外への参照だけ直せば大丈夫です。ワールド全体からタグで探すデバイスは、場所ごとのタグと番号の欄で分けます。

`@editable`を変えたり消したりする前には、MCPで配置値を読んでください。読まれていない欄や、既定値のままの欄は消して大丈夫です。

## やりがちな失敗

自動化する前提のcomponentに、`[]my_class`や`?device`の`@editable`を足してしまうことがあります。**自動生成のコードはこの形に流れやすいです**（この傾向はまだ確認していません）。「`@editable`は非option、配列は子entity」を決まりにして、lintで数えましょう。

`SetComponentProperty`がエラーを返さなかったことを「書けた」とみなすのも危険です。入れ子クラスは黙って無視されます。また、コードの既定値だけにして、エディタで差し替える口を消さないようにしましょう。

## 確認したこと
- 片側だけ確認（v43.00のエディタ）: 未設定のアセット参照・デバイス参照にrefPathを渡して書けること。
- 片側だけ確認（v43.10）: 7の、MCPで設定しにくい欄の洗い出しと置き換え方。
- 未検証: 自動生成のコードが配列やoptionの`@editable`に流れやすいという傾向。

## 関連
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md)
