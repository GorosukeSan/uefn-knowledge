# @editable の設計（型・キー・デバイス参照・MCP 編集性）

> 要約: @editable は「エディターでも MCP / AI からでも安全に設定できる」形にする。文字列キーより `<castable>` クラス、配列よりスカラーや子 entity、デバイス参照よりタグ検索を優先し、ToolTip・範囲・単位を必ず付ける。enum への値の追加は末尾だけ。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（節ごとに確かさを書く）

## 問題 / 背景
- Verse クラスのインスタンス配列（`[]some_class`）は、v43.00 時点では MCP で要素を追加できない。入れ子の設定クラス（`class<concrete>` の @editable）の中身も、MCP の汎用プロパティ設定で書けず（"could not be set"）、Entity 用ツールでも読めない（`is not valid BaseComponent`）。
- 文字列キーはタイプミスしても気付けない。
- Scene Graph component の @editable からレベルのデバイスを選べない、または割り当てが保存されないことがある。

## 解決策

### 1. MCP / AI 編集性を前提に型を選ぶ
| やりたいこと | 推奨 | 避ける |
|---|---|---|
| 色を 3 つ | `Color1` `Color2` `Color3` のスカラー | `[]color` |
| 順序付きリスト / 文字列などの一覧 | 子 entity ＋ 要素 component（＋ `Order`）（[ChildEntitiesAsData](ChildEntitiesAsData.md)） | `[]class` / `[]string` |
| 選択肢 | enum / logic / `concrete_subtype(base)` | Verse クラスインスタンス |
| 種類ごとに違う設定を持つ選択肢 | 派生 component を付け替える（下の 7） | 継承クラスのインスタンス @editable（MCP 自動化が要る場合） |
| 既定の入力定義など | コードの既定値として Verse に書き、@editable 側があればそちらを優先 | MCP で配列を組む |
- 既存インスタンスのサブオブジェクトは、ハッシュ付きプロパティ名（`__verse_0x<hash>_<Name>`）で直接読み書きできる場合がある（ハッシュは .uasset から探す。既定値から変えたフィールドにしか現れない）。
- 入れ子の設定クラスには「2 つの component で設定定義を共有できる」利点があるが、MCP では触れず、エディター作業になる。採用時はその旨をクラス頭コメントに書く。未検証（v43 で MCP のツールセットが拡充されており、v43 以降で変わった可能性）。
- エディター専用でよい多態リスト（`@editable Items:[]abstract_base` で、エディター上で種類を選んで並べる）は、人間には便利。MCP から編集しないと割り切れる場合のみ使う。

### 2. キーは `<castable>` クラスで選ばせる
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
- タイプミスができず、エディターでドロップダウン選択になる。同じキーの Route が複数あれば、全部処理する。

### 3. デバイス参照はタグ検索を併用する
`FindCreativeObjectsWithTag` は `creative_device` の拡張関数（digest の宣言）なので、`creative_device` を継承したクラスの中で呼ぶ。component の `Entity`（`entity`）には無い。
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
- Verse から参照するデバイスは、アウトライナー名に共通接頭辞（例 `<接頭辞>_<種別>_`）を付け、「Verse から使われている」ことが分かるようにする。
- 未検証（v43 以降で変わった可能性）: v43 のリリースノートで、「オプション型の @editable にデバイスを入れるとクラッシュする」「プレハブのインスタンス間で editable を共有する」「デバイスを貼り付けると参照を共有する」不具合が修正されたと告知されている。@editable でのデバイス参照が使えるようになっている可能性がある。

### 4. ToolTip・カテゴリ・範囲・単位
- `@editable_number` で `MinValue` / `MaxValue` を必ず付ける。
- ToolTip に、単位・0 の意味・既定値・関係する設定・落とし穴を書く（[SystemKitFolderConvention](SystemKitFolderConvention.md)）。
- 大きさはスケールではなく、cm の @editable で持つ（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)）。

### 5. ID は文字列直打ちより entity 参照
ID を持つ entity を参照する `id_ref` の抽象クラス（entity 参照版 / 文字列版）を用意し、改名に追従させる。UI は「スロット番号」だけを出し、番号 → 商品などの対応は Scene Graph 側の `[]id_ref` が持つ（UI 用 ID と永続 ID の二重管理をしない）。

### 6. アセット参照は option の @editable
テクスチャなどは `?texture` の @editable にし、ハードコードしない（internal フォルダのアセットは Verse から参照できず、ビルドが通らない）。

### 7. 「種類を選んで種類ごとの設定を持つ」は、人向けと MCP 向けで書き分ける
- 人がエディターで操作するだけなら、抽象クラスの派生を @editable に置くと、詳細パネルのドロップダウンで種類を選べ、選んだ種類ごとに別の @editable を持てる。
```verse
# 断片
flow_action<public> := class<abstract>{}
flow_next<public> := class(flow_action):
    @editable
    Target<public>:?entity = false
flow_reset<public> := class(flow_action){}
flow_finish<public> := class(flow_action){}
```
- v43.00 時点の MCP では、この入れ子インスタンスを操作しにくい（上の 1 の制約）。MCP / Python で組みたい場合は、**同じ形を component の派生で書き**、種類は「どの派生 component を付けるか」で選ぶ。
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
- 基底の型で `GetComponent[flow_action_component]` を引いて派生が返るかは未検証（digest に記述が無い）。上のコードはその前提で書いてある。
- 系統の基底を 1 つにしておくと、エディターと MCP では「1 entity に種類は 1 つ」が保証される。実行時の `AddComponents` では、同じ基底の派生も 2 つ付く（派生側の `<final_super>` の有無にかかわらず。片側だけ確認（v43.00）→ [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)）ので、Verse から付けるときは、付ける前に `GetComponent[基底]` で確かめる。
- さらに、種類ごとの処理を基底の抽象メソッドにすれば、キャストの分岐も不要になる（[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)）。

### 8. @editable で参照されている entity を差し替えたら、参照元を点検する
エディターで entity を置き換えたあとは、その entity を @editable で参照していた component を点検して、参照が切れていないか確かめる。

### 9. @editable の enum に値を足すのは末尾だけ（片側だけ確認（v43.10 のエディター））
- @editable の enum の途中に値を足したら、レベルに置いた component の保存値がずれた（3 つの値が、それぞれ足した 2 つの値と `<enum>_MAX` に化けた）。保存が値の並び順で行われているとみられる。
- 値は末尾に足す。途中に足したなら、足したあとに、配置済みの値を MCP で全部読み返して直す。値の削除・並べ替えも、同じ影響が出ると考える。
- コードの既定値を変えても、置いた component の値は変わらない（[04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md) の 3）。

### 10. option の @editable は「未設定＝オフ／既定」のときだけ使う（片側だけ確認（v43.00。`SetComponentProperty` で書けることを確認））
- 以下の `SetComponentProperty` / `ActorToolset` / `ObjectToolset` は、UEFN を操作する MCP のツール名。確認した v43.x ではツールの名前が今と違うことがある（v44.00 の `ObjectToolset` は `EditorToolset.ObjectToolset`、v43.12 までは `ObjectTools`）。名前は使う版のツール一覧で確かめる。
- v43.00 で、option の具体型参照が MCP から書けるようになり、「option 禁止」の根拠だった MCP 書き込み不可が解消した。規約を「意味で選ぶ」に改め、未設定が「自分／既定」を意味する場合だけ option にする。未設定は Print で知らせる。
- 配置済みの component を点検したところ、空の参照のうち、設定し忘れの疑いは少数だった。ほかは、空＝既定挙動の任意設定だった。option のうち型を変えるのは、「未設定＝自分／既定」の少数だけ。Verse クラスの配列は、子 entity に持たせる（[ChildEntitiesAsData](ChildEntitiesAsData.md)）。
- デバイス参照は非 option とする記録もある（option の @editable にデバイスを入れた瞬間にクラッシュした実績がある。v43 で修正されたと告知されており、3 のとおり再検証待ち）。

### 11. MCP から書けないものは component 側で吸収する（片側だけ確認（v43.x。複数回の試行で再現））
- entity にタグ（`tag_component`）を書けない → component が `OnBeginSimulation` で自分に `AddTag` する（[TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md) の 6）。
- enum を変更できない → 継承（派生 component）で置き分ける（7）。
- prefab の `Categories` が書き込めず、空で保存された例がある（版を戻すと解消した）。
- クラシックデバイスに `VerseTagMarkup` が無いときは、`ActorToolset` の `AddComponent`（`VerseTagMarkupComponent`）で付け、`ObjectToolset` の `SetProperties` で「空リスト → 全リスト」の順に書く。タグの設定は、空リストで一度初期化してから全体を書く。

## アンチパターン
- MCP 自動化前提なのに、Verse クラス配列の @editable を作る（v43.00 時点では MCP で要素を追加できない）。
- 文字列キーの一致で振り分ける。
- デバイスの @editable の割り当てを、保存を確認せずに本番へ出す。

## 関連
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
- [04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)
