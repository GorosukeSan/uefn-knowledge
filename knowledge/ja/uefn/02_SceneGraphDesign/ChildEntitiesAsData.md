# 子 entity を設定データとして使う（配列 @editable の代わり）

> 要約: 候補リスト・順序付きリスト・分岐ツリーを @editable 配列ではなく「子 entity ＋ component」で表す。エディターや MCP からの複製・並べ替えだけで設定でき、1 要素 = 1 entity なので MCP / Python でも編集・自動生成できる。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- Verse クラスのインスタンス配列 @editable は、v43.00 時点では MCP で要素追加できない（[EditableDesign](EditableDesign.md)）。
- 配列 @editable はエディターでの並べ替え・複製がしにくい。
- MCP / Python で確実にできるのは「entity をツリーとして配置する」「component を付け外しする」「component のスカラー @editable を設定する」こと。配列への要素操作は自動化の妨げになる。

## 解決策

### 1. 配列 @editable を「要素 component ＋ コンテナ component」に置き換える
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
アウトライナーでは次のように組む。要素を増やすのは子 entity を複製するだけ。
```
List (allowed_id_list_component)
├─ Item (allowed_id_component)  Id = "A"
├─ Item (allowed_id_component)  Id = "B"
└─ Item (allowed_id_component)  Id = "C"
```

### 2. 直下の子だけを見る汎用関数を用意
```verse
# 断片
(E:entity).GetChildComponents<public>(T:castable_subtype(t) where t:subtype(component)):[]t =
    for (Child : E.GetEntities(), C := Child.GetComponent[T]):
        C
```
- 用途: モード候補、ループで回る地点、遷移の条件、付与アイテム一覧、HUD を一緒に出すアイテム。
- `GetEntities()` は直下の子だけを返す。複数階層を探すなら `FindDescendantComponents` などを使う。`FindDescendant*` は**起点の entity 自身も結果に含む**（digest のコメントは「including `InEntity`」。digest の宣言）ので、「子だけ」を見たいときは `GetEntities()` 経由にする。

### 3. 順序は明示の `Order:int` を使う
- 「子の並び順＝候補の順」として扱う実装と、`Order` フィールドで明示する実装があった。
- 返り順の保証: `FindDescendant*` / `FindAncestor*` / タグ検索は、返す順序が未規定で将来変わりうる（digest の宣言）。`GetEntities()` の順序は記述が無いので、保証なしとして扱う。「収集順を Index にするとエディターで並べ替えたときに結果が変わる」という実プロジェクトでの観察とも一致する。
- **順序に意味があるなら `Order` を持たせ、並び順非依存で走査する**（[GameLoopStepPattern](GameLoopStepPattern.md) の FindNextStep）。
- エディター上の配列や子の並びが昇順だとは仮定しない（節目テーブル等も順序非依存に走査）。

### 4. 要素の「種類」も component の派生で表す
要素ごとに振る舞いを変えたいとき（次へ / リセット / 中断 / 終了 など）は、要素 entity に付ける component を派生で分ける。MCP からは「どの派生を付けるか」で種類を選べる（[EditableDesign](EditableDesign.md) の 7）。

### 5. 地点の割り当ては親が行う
地点 component はマーカーに徹し、親が子孫の地点を集めて「1 人 1 地点」を割り当てて 1 回だけ移す。各地点が同じイベントで全員を処理すると、各プレイヤーが地点数ぶん移動・リスポーンし、最終位置が受信順依存になる。地点数を超えたプレイヤーはその場に残す、など溢れ時の挙動も決める。

### 6. 分岐ツリー（会話等）を entity 階層で表す
選択結果を int にし、「いま表示中の内容を持つ entity の直下の子」から値が一致する action component（報酬・続き）をすべて呼ぶ。続きの component が次の内容を持ち、以降はその子へ振り分ける → 分岐がアウトライナーの階層と同じ形になる。

### 7. 1 要素 = 1 entity で UI を組む
ボタン・ラベルを子 entity の component として並べ、親が `FindDescendantComponents` で集めて UI を構成する。

### 8. 既存のクラス配列を子 entity に置き換えるときの型と移行の順（ビルドで確認（v43.00））
- 要素 component の中の「別 entity の一覧」（商品、対象、地点）は `[]id_reference` のようなクラス配列にせず **`[]entity`** にする（v43.00 時点で MCP から書けると確認できた配列は `[]entity` だけ）。読む側で `id_entity_reference{Entity := …}` などの参照クラスへ変換すれば、既存の処理はそのまま使える。
- 複数行の本文は `@editable_text_box: MultiLine := true` の 1 つの `string` にして改行で分ける（`[]string` の MCP 書き込みは未検証。文字列の分割は `for (Ch : Text)` で書ける）。
- 順序は `has_order` interface（`GetOrder():int`）と `SortByOrder(Items:[]t where t:subtype(has_order))` を共通層に置き、要素 component に実装させる。
- 移行は「子があれば子、無ければ旧配列、無ければコードのプリセット」の順で読む形にして旧経路を残す。配置するまで挙動が変わらないので、ビルドだけで入れられる。配置と旧配列の削除は別の作業（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)）。
- 対象の例: メニューのタブ、メニューのカテゴリ、紹介ページ、会話ノード（選択肢は孫 entity）。

### 9. 配列と子 entity が併存するとき、どちらが使われるかを先に確かめる／大きなパッケージに詰め込まない
- 互換のため旧配列を fallback に残すと、配列を直しても表示が変わらない（子 entity があれば子だけが使われる）ことがある。優先される側をコメントに書き、レベル側を MCP で読んで確かめる（[SingleSourceOfTruth](SingleSourceOfTruth.md) の 4）。
- 子 entity の設定値でも、MCP から書けない参照（アセット参照など）が残ることがある（NPC のキャラクター定義アセットの参照は、試した書式では v43.00 時点の MCP で設定できず、エディタで手作業になった）。移行の計画に「エディタでお願いする項目」として入れる。
- 1 つの entity パッケージに大量の entity・component を詰めると、どれを触っても変わり、テスト用の値の行き来や、Verse の欄を足しただけの保存し直しが無関係な変更に混ざる。子 entity を別ファイルに分け、テスト値はレベルの外で変える。

## アンチパターン
- 子の走査順を暗黙の Index にする。
- 地点 component がそれぞれ全員をテレポートする。
- MCP / Python で自動化する設定に `[]string` などの配列 @editable を使う（v43.00 時点で MCP から書けると確認できた配列は `[]entity` だけ。`[]string` の書き込みは未検証）。
- 「子だけ」のつもりで `FindDescendantComponents` を使い、自分の entity の component も拾う。

## 関連
- [EditableDesign](EditableDesign.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
