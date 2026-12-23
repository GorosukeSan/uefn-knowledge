# 子 entity を設定データとして使う（配列 @editable の代わり）

> 要約: 配列の`@editable`に要素を足したり並べ替えたりするのがつらい、MCPから追加できない、という場合に、子entityをデータにする形を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

候補リスト、順序付きリスト、分岐ツリーといった設定は、配列の`@editable`の代わりに「子entity＋component」で表せます。エディターで複製や並べ替えをするだけで設定でき、1要素 = 1entityなのでMCPやPythonでも編集・自動生成できます。

Verseクラスのインスタンス配列の`@editable`は、v43.00時点ではMCPから要素を追加できません（[EditableDesign](EditableDesign.md)）。エディターでの並べ替えや複製もしにくいです。

MCPやPythonで確実にできるのは、entityをツリーとして配置する、componentを付け外しする、componentのスカラー`@editable`を設定する、の3つです。配列の要素をいじる操作があると、そこで自動化が止まってしまいます。

## 組み立て方

### 1. 配列を「要素component＋コンテナcomponent」に置き換える
```verse
# 断片
# 避ける: @editable AllowedIds:[]string = array{}

allowed_id_component<public> := class<final_super>(component):
    @editable
    Id<public>:string = ""

allowed_id_list_component<public> := class<final_super>(component):
    GetIds<public>():[]string =
        for (Child : Entity.GetEntities(), Item := Child.GetComponent[allowed_id_component]):
            Item.Id
```

`[]string`の配列を持つ代わりに、1要素ぶんのIdを持つcomponentと、それを集めるcomponentを用意します。アウトライナーでは次のように組んでください。

```
List (allowed_id_list_component)
├─ Item (allowed_id_component)  Id = "A"
├─ Item (allowed_id_component)  Id = "B"
└─ Item (allowed_id_component)  Id = "C"
```

要素を増やしたいときは、子entityを複製するだけです。

### 2. 直下の子だけを見る汎用関数を用意する
```verse
# 断片
(E:entity).GetChildComponents<public>(T:castable_subtype(t) where t:subtype(component)):[]t =
    for (Child : E.GetEntities(), C := Child.GetComponent[T]):
        C
```

モード候補、ループで回る地点、遷移の条件、付与アイテムの一覧、HUDを一緒に出すアイテムなどに使えます。

`GetEntities()`は直下の子だけを返します。何階層も下まで探したい場合は、`FindDescendantComponents`などを使いましょう。

気を付けたいのは、`FindDescendant*`が起点のentity自身も結果に含むことです。「子だけ」を見たいときは、`GetEntities()`経由にしてください。

### 3. 順序は`Order:int`で明示する
子の並び順をそのまま候補の順にする実装と、`Order`フィールドで明示する実装がありました。

`FindDescendant*`・`FindAncestor*`・タグ検索は、返す順番が決まっていなくて、将来変わる可能性があります。`GetEntities()`の順番は何も書かれていないので、こちらも保証なしと考えます。実際のプロジェクトでも、集めた順をIndexにすると、エディターで並べ替えたときに結果が変わりました。

順番に意味があるなら`Order`を持たせて、並び順に頼らず走査しましょう（[GameLoopStepPattern](GameLoopStepPattern.md)のFindNextStep）。エディター上の配列や子の並びが昇順だ、とも思わないでください。節目テーブルなども、順番に依存しない形で走査します。

#### 使用例: Orderの順に子を読む

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /UnrealEngine.com/Temporary }

step_item_component<public> := class<final_super>(component):
    @editable
    Order<public>:int = 0

    @editable
    Label<public>:string = ""

step_list_component<public> := class<final_super>(component):
    # 直下の子から集めて、Order の小さい順に並べる
    GetSteps<public>()<transacts>:[]step_item_component =
        Steps := for (Child : Entity.GetEntities(), Item := Child.GetComponent[step_item_component]):
            Item
        SortBy(Steps, IsEarlier)

    IsEarlier<private>(Left:step_item_component, Right:step_item_component)<decides><computes>:void =
        Left.Order < Right.Order

    OnSimulate<override>()<suspends>:void =
        for (Step : GetSteps()):
            Print(Step.Label)
            Sleep(1.0)
```
（型チェック済み・v44.10）

親の`step_list_component`に子entityを並べ、それぞれに`step_item_component`を付けて`Order`と`Label`を入れます。アウトライナーで並べ替えても、実行する順番は`Order`で決まります。型チェックまでで、UEFNでは動かしていません。

### 4. 要素の「種類」もcomponentの派生で表す
「次へ」「リセット」「中断」「終了」のように要素ごとに振る舞いを変えたい場合は、要素のentityに付けるcomponentを派生で分けます。MCPからは、どの派生を付けるかで種類を選べます（[EditableDesign](EditableDesign.md)の7）。

### 5. 地点の割り当ては親が行う
地点のcomponentは目印に徹します。親が子孫の地点を集めて、「1人1地点」を割り当てて1回だけ移動させます。

というのも、各地点が同じイベントで全員を処理すると、プレイヤーが地点の数だけ移動やリスポーンをします。最後にどこに立つかは、受け取る順番しだいになってしまいます。地点より人が多い場合はその場に残すなど、あふれたときの動きも決めておきましょう。

### 6. 分岐ツリー（会話など）はentityの階層で表す
選択の結果はintにします。そして「いま表示中の内容を持つentityの直下の子」から、値が一致するaction component（報酬・続き）をすべて呼びます。

続きのcomponentが次の内容を持っていて、その先はその子へ振り分けます。分岐が、アウトライナーの階層とそのまま同じ形になるわけです。

### 7. 1要素 = 1entityでUIを組む
ボタンやラベルは子entityのcomponentとして並べます。親が`FindDescendantComponents`で集めて、UIを組み立てます。

### 8. 既存のクラス配列を子entityに置き換える
要素componentの中で「別のentityの一覧」（商品、対象、地点）を持つなら、`[]id_reference`のようなクラス配列をやめて`[]entity`にしてください。v43.00時点でMCPから書けると確認できた配列は`[]entity`だけです。読む側で`id_entity_reference{Entity := …}`などの参照クラスに変換すれば、今の処理はそのまま使えます。

複数行の本文は、`@editable_text_box: MultiLine := true`を付けた1つの`string`にして、改行で分けます。文字列の分割は`for (Ch : Text)`で書けます。

順序は、共通層に`has_order` interface（`GetOrder():int`）と`SortByOrder(Items:[]t where t:subtype(has_order))`を置いて、要素componentに実装させます。

移行するときは「子があれば子、無ければ旧配列、無ければコードのプリセット」の順で読むようにして、古い経路を残しておきます。配置するまで挙動が変わらないので、ビルドだけで入れられます。配置と旧配列の削除は、別の作業にしてください（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)）。

対象になるのは、メニューのタブやカテゴリ、紹介ページ、会話ノード（選択肢は孫entity）などです。

### 9. 配列と子entityが両方あるときと、パッケージの分け方
互換のために旧配列を予備で残すと、配列を直しても表示が変わらないことがあります。子entityがあれば、子だけが使われるからです。どちらが優先されるかをコメントに書いて、レベル側はMCPで読んで確かめましょう（[SingleSourceOfTruth](SingleSourceOfTruth.md)の4）。

また、子entityにしても、アセット参照のようにMCPから書けない欄が残ることがあります。NPCのキャラクター定義アセットの参照は、試した書式ではv43.00時点のMCPで設定できず、手作業になりました。移行の計画には「エディタでお願いする項目」として入れておきましょう。

もう1つ、1つのentityパッケージに大量のentityやcomponentを詰めると、どれを触ってもそのパッケージが変わります。テスト値の行き来や、Verseの欄を足しただけの保存し直しが、関係ない変更に混ざってしまいます。子entityは別ファイルに分けて、テスト値はレベルの外で変えましょう。

## やりがちな失敗
- 子を走査した順番を、そのままIndexにしてしまう。
- 地点のcomponentが、それぞれ全員をテレポートする。
- MCPやPythonで自動化する設定に`[]string`などの配列の`@editable`を使う（書けると確認できた配列は`[]entity`だけです）。
- 「子だけ」のつもりで`FindDescendantComponents`を使い、自分のentityのcomponentまで拾う。

## 確認したこと
- 片側だけ確認: このページ全体。
- ビルドで確認（v43.00）: 8の型と移行の順。
- 未検証: MCPからの`[]string`の書き込み。
- `FindDescendant*`が起点を含むことと返す順番の扱いは、digestの宣言とコメント（including `InEntity`）をもとにしています。

## 関連
- [EditableDesign](EditableDesign.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
