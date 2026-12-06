# generator

> 要約: `generator(t)` は「`for` で順に取り出すことだけができる」要素の並びの型。エンジン側の検索 API（`FindDescendantEntities`・`FindCreativeObjectsWithTag`・`FindOverlapHits` など）の戻り値に使われる。ユーザーのコードからは値を作れず、配列も渡せない。`Length`・添字・`=`・`+`・文字列化は無い。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: 

## 宣言
```verse
generator(t)        # 組み込みの型を作る式。丸かっこで書く
```
- 型の別名は付けられる（`int_gen := generator(int)`）。

## できること
| 書き方 | 結果 |
|---|---|
| `for (X : G) { ... }` | 1 つずつ取り出せる。フィルタ（`for (X : G, X > 1)`）、キャスト（`for (C : G, M := mesh_component[C])`）、2 つ重ねる（`for (A : G, B : A.FindDescendantEntities(entity))`）も使える |
| `A := for (X : G) { X }` | 配列 `[]t` に変換する。数・添字・`Last[]` などが要るときはこの形にしてから使う |
| 引数・戻り値・ローカル定数の型 | `F(G:generator(t))`、`F():generator(entity) = E.FindDescendantEntities(entity)`、`G := E.Find...()` |
| 要素型を広げて渡す（共変） | `generator(mesh_component)` → `generator(component)`、`generator(entity)` → `generator(any)` は通る |
| 型引数つきの関数 | `ToArray(G:generator(t) where t:type):[]t = for (X : G) { X }` は通る |
| 同じ値を 2 回 `for` で回す | 型の上では通る（実行結果は「実行時の中身」を参照） |

## できないこと
| 書き方 | エラー |
|---|---|
| `G.Length` | 3506（Unknown member `Length` in `generator(...)`） |
| `G[0]`、`set G[0] = ...` | 3509（`operator'()'` の候補が配列だけ） |
| 配列を `generator(t)` として渡す・返す・初期化する（`F(array{1, 2})`、`X:generator(int) = array{}`） | 3509 / 3510（`[]t` は `generator(t)` の部分型ではない）。UEFN 43.00 相当の古いコンパイラでも同じ |
| `generator(t)` を `[]t` に入れる（`A:[]int = G`） | 3510 |
| `sync (X : G)`・`race`・`rush` で回す | 3552（「Concurrent macro with iterator is not currently supported」。配列でも同じ） |

## `I -> X : G` の形
- 配列では `I -> X : A` の `I` は添字（`int`）だが、`generator` では **`I` も `X` も要素の型** になる（コンパイラが key・value 両方を要素型にしている）。添字を数えたいときは配列にしてから `I -> X : A` で回すか、`var` で数える。
- 型エラーにはならないので、`I` を `int` として使ったところで初めて 3509 が出る。

## 効果
- `for (X : G) { set N += 1 }` のように `var` を使う関数には `<allocates>` 以上が要る（generator とは関係なく `var` の決まり）。

## 実行時の中身
- 並び順は API ごとの探索順で、公開された決まりは無い。順番に頼らない。

## 配列と分けている理由
Epic の公式の説明は見つかっていない。以下は根拠ごとに分けて書く。
- `generator` という名前は、Verse の最初の版から「将来使う予約語」（`ReservedFuture`）として押さえてあり、FN 29.30 で型として使えるようになった。
- タグ検索の配列版 `GetCreativeObjectsWithTag(s)`（`[]creative_object_interface` を返す）は `@deprecated` になり、generator 版の `FindCreativeObjectsWithTag` に置き換えられた（v43.12 digest）。
- 戻り値の型を「`for` で回せる」だけにしておけば、後で中身を lazy（回した分だけ探す・途中で抜ければ残りは探さない）に変えても、利用側のコードは変わらない。最初から `[]t` を返していると、利用側が `Length` や添字を使うので、lazy に変えると壊れる。分けているのは、この差し替えの余地を残すためと考えられる。
**コミュニティでの説明（非公式）**
- Epic の開発者フォーラム（2024-11）では、利用者（Epic のスタッフではない）が「配列にパフォーマンスの問題が見つかったため」と答えている。公式の裏付けは無い。
**今の実装との関係**
- 今の UEFN（v43.12）では、呼んだ時点で全部集めた配列を返している（→「実行時の中身」）。なので配列にしてから使っても損はほぼ無い。

## generator を返す公開 API（v43.12 digest）
| パッケージ | 関数 | 要素型 |
|---|---|---|
| `/Verse.org/SceneGraph` | `(entity).FindDescendantEntities(entity_type)`、`FindAncestorEntities(entity_type)` | `entity_type` |
| 〃 | `(entity).FindDescendantEntitiesWithComponent(component_type)`、`FindAncestorEntitiesWithComponent(component_type)` | `entity` |
| 〃 | `(entity).FindDescendantComponents(component_type)`、`FindAncestorComponents(component_type)` | `component_type` |
| 〃 | `(entity).FindDescendantEntitiesWithTag(tag_type)`、`FindAncestorEntitiesWithTag(tag_type)` | `entity` |
| 〃 | `(entity).FindOverlapHits(...)`（3 種） | `overlap_hit` |
| 〃 | `(entity).FindSweepHits(...)`（3 種） | `sweep_hit` |
| `/Fortnite.com/...` | `(creative_device / creative_device_base / npc_behavior / entity).FindCreativeObjectsWithTag(...)`（tag の型・tag の値の 2 種ずつ） | `creative_object_interface` |
| `/UnrealEngine.com/...` | `FindItems()`（`<reads>`） | `entity` |
| 〃 | `FindInventories()`（`<reads>`） | `inventory_component` |
- `<epic_internal>` では `mesh_component.GetMaterials()`（`generator(material)`）や `listenable(generator(collision_hit))` 型の衝突イベントがある（→ `EpicInternal/Verse/mesh_component/`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

# 子孫のメッシュを全部集めて数える
CountMeshes(Root:entity)<transacts>:int =
    Meshes := for (C : Root.FindDescendantComponents(mesh_component)) { C }
    Meshes.Length

# 最初の 1 つだけ欲しい
FirstTagged(Root:entity, T:castable_subtype(tag))<transacts><decides>:entity =
    All := for (E : Root.FindDescendantEntitiesWithTag(T)) { E }
    All[0]

# generator をそのまま受けて配列に直す汎用関数
ToArray(G:generator(t) where t:type):[]t = for (X : G) { X }
```

## 注意点
- 数・最初の要素・添字が要るときは、まず `for` で配列にする。何度も使う結果は配列にして持っておく（検索を呼び直すとその都度探索が走る）。
- クラスのフィールドに `generator(t)` 型は書けるが、初期値に配列を入れられないので、実質エンジンの戻り値を入れるときしか使えない。
