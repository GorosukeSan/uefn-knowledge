# @editable の設計（型・キー・デバイス参照・MCP 編集性）

> 要約: `@editable`の配列がMCPから追加できない、enumに値を足したら配置済みの値がずれた、という場合に備えて、型の選び方と気を付ける所をまとめます。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（節ごとに確かさを書く）

`@editable`は、エディターでもMCPやAIからでも安全に設定できる形にしておきたいものです。文字列キーより`<castable>`クラス、配列よりスカラーや子entity、デバイス参照よりタグ検索を優先して、ToolTip・範囲・単位は必ず付けましょう。

特に困るのは、Verseクラスのインスタンス配列（`[]some_class`）です。v43.00の時点ではMCPから要素を追加できません。入れ子の設定クラス（`class<concrete>`の`@editable`）の中身も、MCPの汎用プロパティ設定では書けません（"could not be set"）。Entity用ツールでも読めません（`is not valid BaseComponent`）。

ほかにも、文字列キーは打ち間違えても気付けません。Scene Graphのcomponentの`@editable`では、レベルのデバイスを選べなかったり、割り当てが保存されなかったりすることもあります。

## 設計の考え方

### 1. MCPやAIで編集することを前提に型を選ぶ
| やりたいこと | オススメ | 避けたい形 |
|---|---|---|
| 色を3つ | `Color1` `Color2` `Color3`のスカラー | `[]color` |
| 順序付きリストや文字列などの一覧 | 子entity＋要素component（＋`Order`）（[ChildEntitiesAsData](ChildEntitiesAsData.md)） | `[]class` / `[]string` |
| 選択肢 | enum / logic / `concrete_subtype(base)` | Verseクラスのインスタンス |
| 種類ごとに違う設定を持つ選択肢 | 派生componentの付け替え（下の7） | 継承クラスのインスタンス`@editable`（MCPで自動化したい場合） |
| 既定の入力定義など | コードの既定値としてVerseに書き、`@editable`側があればそちらを優先 | MCPで配列を組む |

既存のインスタンスのサブオブジェクトは、ハッシュ付きのプロパティ名（`__verse_0x<hash>_<Name>`）で直接読み書きできる場合があります。ハッシュは.uassetから探しますが、既定値から変えたフィールドにしか現れません。

入れ子の設定クラスには、2つのcomponentで設定の定義を共有できる利点があります。その代わりMCPでは触れず、エディターでの作業になるので、採用するときはクラス頭のコメントに書いておいてください。v43以降はMCPのツールが増えているため、状況が変わった可能性もあります（まだ確認していません）。

エディター専用でよければ、`@editable Items:[]abstract_base`のように、エディター上で種類を選んで並べるリストも人間には便利です。MCPから編集しないと割り切れる場合にだけ使いましょう。

### 2. キーは`<castable>`クラスで選ばせる
```verse
# 断片
event_key<public> := class<abstract><castable>:
    @editable
    RequiredStates<public>:[]state_reference = array{}
unassigned_key<public> := class<final>(event_key){}   # 何にも一致しない既定値

route<public> := class<final>:
    @editable
    Key<public>:concrete_subtype(event_key) = unassigned_key
    Matches<public>(Target:event_key)<decides><transacts>:void =
        Key[Target]        # キャスト成否で照合
```

打ち間違いがなくなり、エディターではドロップダウンで選べるようになります。同じキーのRouteが複数あれば、全部処理します。

### 3. デバイス参照はタグ検索も使う
`FindCreativeObjectsWithTag`は`creative_device`の拡張関数なので、`creative_device`を継承したクラスの中で呼びます。componentの`Entity`（`entity`）にはありません。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Verse }

spawner_tag<public> := class(tag){}

spawner_finder_device<public> := class(creative_device):
    @editable
    SearchRadius<public>:float = 5000.0

    FindNearestSpawner<public>(Position:vector3)<transacts>:?npc_spawner_device =
        var Best:?npc_spawner_device = false
        var BestDistance:float = SearchRadius
        for (Obj : FindCreativeObjectsWithTag(spawner_tag{}), Candidate := npc_spawner_device[Obj]):
            Gap := Distance(Obj.GetTransform().Translation, Position)
            if (Gap <= BestDistance):
                set Best = option{Candidate}
                set BestDistance = Gap
        Best
```
（型チェック済み・v44.00）

タグの付いたスポナーの中から、指定した位置にいちばん近いものを探す例です。Verseから参照するデバイスは、アウトライナー名に`<接頭辞>_<種別>_`のような共通の接頭辞を付けると、「Verseから使われている」と分かります。

v43では「オプション型の`@editable`にデバイスを入れるとクラッシュする」「プレハブのインスタンス間でeditableを共有する」「デバイスを貼り付けると参照を共有する」という不具合の修正が告知されています。`@editable`でのデバイス参照が使えるようになっている可能性がありますが、まだ確認していません。

### 4. ToolTip・カテゴリ・範囲・単位を付ける
`@editable_number`では、`MinValue` / `MaxValue`を必ず付けてください。ToolTipには、単位・0の意味・既定値・関係する設定・落とし穴を書いてあげます（[SystemKitFolderConvention](SystemKitFolderConvention.md)）。

大きさはスケールではなく、cmの`@editable`で持ちます（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)）。

### 5. IDは文字列の直打ちよりentity参照
IDを持つentityを参照する`id_ref`の抽象クラス（entity参照版と文字列版）を用意すると、改名にも追従できます。

UIは「スロット番号」だけを出して、番号と商品などの対応は、Scene Graph側の`[]id_ref`が持ちます。UI用のIDと永続IDを二重に管理しないためです。

### 6. アセット参照はoptionの@editable
テクスチャなどは`?texture`の`@editable`にして、ハードコードしないでください。internalフォルダのアセットはVerseから参照できず、ビルドが通りません。

必ず設定してほしいアセットは、componentなら`Icon:texture`のように、optionにせず既定値も書かない形にもできます。コード側で未設定のチェックがいりません。未設定のまま置くと、エディタが「初期化の必要なプロパティがある」と知らせるようです（こちらは未確認です）。

### 7. 種類ごとの設定は、人向けとMCP向けで書き分ける
人がエディターで操作するだけなら、抽象クラスの派生を`@editable`に置く方法があります。詳細パネルのドロップダウンで種類を選べて、種類ごとに別の`@editable`を持てます。

```verse
# 断片
flow_action<public> := class<abstract>{}
flow_next<public> := class(flow_action):
    @editable
    Target<public>:?entity = false
flow_reset<public> := class(flow_action){}
flow_finish<public> := class(flow_action){}
```

ただ、v43.00の時点のMCPでは、この入れ子のインスタンスは操作しにくいです（上の1の制約）。MCPやPythonで組みたい場合は、同じ形をcomponentの派生で書いて、どの派生componentを付けるかで種類を選びます。

```verse
# 断片
flow_action_component<public> := class<abstract><final_super>(component){}   # 系統の基底
flow_next_component<public> := class(flow_action_component):                # 派生に <final_super> は付けない
    @editable
    Target<public>:?entity = false
flow_reset_component<public> := class(flow_action_component){}
flow_finish_component<public> := class(flow_action_component){}

Run(Node:entity):void =
    if (Action := Node.GetComponent[flow_action_component]):
        if (Next := flow_next_component[Action]):
            GoTo(Next.Target)
        else if (flow_reset_component[Action]):
            Reset()
```

このコードは、基底の型で`GetComponent[flow_action_component]`を引くと派生が返る、という前提で書いています。そこはまだ確認していません。

系統の基底を1つにしておくと、エディターとMCPでは「1entityに種類は1つ」が保証されます。一方で実行時の`AddComponents`では、派生側の`<final_super>`の有無にかかわらず、同じ基底の派生が2つ付きます（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)）。Verseから付けるときは、先に`GetComponent[基底]`で確かめてください。

種類ごとの処理を基底の抽象メソッドにすれば、キャストの分岐もいらなくなります（[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)）。

### 8. 参照されているentityを差し替えたら、参照元を点検する
エディターでentityを置き換えたあとは、そのentityを`@editable`で参照していたcomponentを点検します。参照が切れていないか確かめてあげましょう。

### 9. enumに値を足すのは末尾だけ
`@editable`のenumの途中に値を足したら、レベルに置いたcomponentの保存値がずれました。3つの値が、それぞれ足した2つの値と`<enum>_MAX`に化けています。保存が値の並び順で行われているようです。

値は末尾に足してください。もし途中に足した場合は、配置済みの値をMCPで全部読み返して直します。値の削除や並べ替えでも、同じ影響が出ると考えてください。

ちなみに、コードの既定値を変えても、置いたcomponentの値は変わりません（[04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)の3）。

### 10. optionは「未設定＝オフや既定」のときだけ
10と11の操作に使う`SetComponentProperty` / `ActorToolset` / `ObjectToolset`は、UEFNを操作するMCPのツール名です。版によって名前が違い、`ObjectToolset`はv44.00では`EditorToolset.ObjectToolset`、v43.12までは`ObjectTools`でした。使う版のツール一覧で確かめてください。

v43.00では、optionの具体型参照もMCPから書けます。そのため「optionは禁止」とせず、意味で選びます。optionにするのは、未設定が「自分」や「既定」を意味する場合だけです。未設定はPrintで知らせましょう。

配置済みのcomponentを点検したところ、空の参照のうち、設定し忘れが疑われるものは少数でした。ほとんどは、空＝既定の挙動という任意の設定です。型を変えるのは少数の「未設定＝自分や既定」だけで、Verseクラスの配列は子entityに持たせます（[ChildEntitiesAsData](ChildEntitiesAsData.md)）。

デバイス参照はoptionにしない、という記録もあります。optionの`@editable`にデバイスを入れた瞬間にクラッシュしたことがあるためです。3のとおり修正は告知されていますが、再検証はまだです。

### 11. MCPから書けないものはcomponent側で吸収する
- entityにタグ（`tag_component`）を書けないので、componentが`OnBeginSimulation`で自分に`AddTag`します（[TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)の6）。
- enumを変更できないときは、派生componentで置き分けます（7）。
- prefabの`Categories`が書き込めず、空で保存された例があります。版を戻すと解消しました。
- クラシックデバイスに`VerseTagMarkup`がないときは、`ActorToolset`の`AddComponent`（`VerseTagMarkupComponent`）で付けます。そして`ObjectToolset`の`SetProperties`で、「空リスト → 全リスト」の順に書いてください。一度空にしてから全体を書く形です。

### 12. 構造体を@editableにするならstruct<concrete>
構造体を`<concrete>`にして、編集したいフィールドにも`@editable`を付けると、構造体やその配列を詳細パネルで編集できます。MCPで編集する場合は、先に1の制約（入れ子と配列を避ける）を見てください。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

row_data := struct<concrete>:
    @editable
    Name:string = ""
    @editable
    Count:int = 0

table_component := class<final_super>(component):
    @editable
    Rows:[]row_data = array{}

    OnSimulate<override>()<suspends>:void =
        for (Row : Rows):
            Print("{Row.Name}: {Row.Count}")
```
（型チェック済み・v44.10）

型チェックは通っていますが、エディタでの表示は確認していません。

### 13. map型の@editable
v44.00のリリースノート（エディタの節）には「[Verse] Added allowable @editable maps」とあります。ただ、キーと値に使える型、エディタでの表示、MCPからの書き込みは書かれていません。

今のところmapの`@editable`を前提に設計するのは避けましょう。使う場合は、先にエディタで表示と保存を確かめて、MCPから書けるかも確かめます。

## やりがちな失敗
MCPで自動化するつもりなのに、Verseクラス配列の`@editable`を作ってしまうことです。文字列キーの一致で振り分けるのも避けたいところです。デバイスの`@editable`の割り当ては、保存を確認せずに本番へ出さないでください。

## 確認したこと
- 片側だけ確認: このページ全体。細かい条件は次のとおりです。
- 未検証: 1の、入れ子の設定クラスの扱いがv43以降で変わったかどうか。
- 型チェック済み（v44.00）: 3のコード。`FindCreativeObjectsWithTag`が拡張関数であることは、digestの宣言をもとにしています。
- 未検証（v43以降で変わった可能性）: 3のデバイス参照の不具合修正。
- 未検証: 6の、未設定のときのエディタの知らせ（2026-07の投稿時点）。
- 未検証: 7の、基底の型の`GetComponent`で派生が返るか（digestに記述がありません）。
- 片側だけ確認（v43.00）: 7の、実行時に同じ基底の派生が2つ付くこと。
- 片側だけ確認（v43.10のエディター）: 9の保存値のずれ。
- 片側だけ確認（v43.00。`SetComponentProperty`で書けることを確認）: 10のoption。
- 片側だけ確認（v43.x。複数回の試行で再現）: 11。
- 型チェック済み（v44.10）: 12のコード。エディタの表示は未検証です。
- 13は公式ドキュメントの内容で、実機は未確認です。

## 関連
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
- [04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)
