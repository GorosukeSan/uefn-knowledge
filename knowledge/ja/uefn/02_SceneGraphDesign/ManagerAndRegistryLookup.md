# Manager / Registry の探し方と依存の示し方

> 要約: 「ワールドに1つ」のマネージャーや親のcomponentを探すコードがあちこちに散らばって、どれが返るか分からない。そんなときのための、探し方のまとめ方と、見つからない場合の扱い方を紹介します。
> 対象: UEFN v43.00

## 探し方がばらつくと困る

プレイヤー管理、グリッド、レジストリのような「ワールドに1つ」のサービスや、祖先の持ち主を探す処理はよく出てきます。これを各所に書くと、ワールド全体を探すのか子孫を探すのか、失敗したらどうするのかがばらつきます。

`FindDescendantComponents`の戻り値の順は決まっていません。そのため、同じ種類のManagerが複数あると、どれが返るか分かりません。

しかも`FindDescendant*`は、**起点のentity自身も結果に含みます**。Managerが自分と同じ型を集めると、自分も入ってしまいます。

もう一つ、収集する作り方には気づきにくい所があります。「基底を継承していない」場合も「entityが親の子孫にない」場合も、**エラーなしで何も起きません**。

なので、汎用の探索関数は1か所に置いて、結果をキャッシュします。依存しているものは`<decides>`で示して、無い場合に失敗するのかフォールバックするのかを決めておきます。

## まとめ方

### 1. 汎用探索関数を共通モジュールに集約

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# 自分 → 親へ再帰
(E:entity).FindComponentUpward<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    if (C := E.GetComponent[T]) then C
    else E.GetParent[].FindComponentUpward[T]

# SimulationEntity 配下の最初の 1 つ（ワールドに 1 つ前提のサービスロケーター）
(E:entity).FindWorldSingleton<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    first (C : E.GetSimulationEntity[].FindDescendantComponents(T)):
        C
```
（型チェック済み・v44.00）

自分から親へさかのぼって探す関数と、SimulationEntity配下の最初の1つを返す関数です。後者は「ワールドに1つ」が前提のサービスを探すのに使います。

ここで使っている**`first`はブロック形だけ使えます**。1行形の`first (C : Candidates): C`は、関数の定義として読まれてしまいます。予約語の`first`は定義名に使えないので3514になり、3502 / 3547 / 3598も出ます。`option{}`の中、`if`の中で変数に入れる形、フィルター付きでも同じです。

ブロック形は`<decides>`の式なので、失敗コンテキストの外に書くと3512になります。`<decides>`関数の本体や`option:`の中なら通ります。上の関数は`<decides>`なので、そのまま書けています。

戻り値は`?int`のようなoptionにはならず、要素の型そのものです。1行形（`first (C : ...): C`）は書かないでください。

`GetParentFeature[]`のような名前付きの入口は、読みやすくするための1行ラッパーとして残して大丈夫です。ワールド探索は、「ワールドに1つ」の前提でだけ使ってください。

### 2. 登録・収集の範囲は自分の子孫に限る

Managerが管理対象を集めるときは、`Entity.FindDescendantComponents`に限定します。ワールド全体から別のものを拾わずに済み、同じ仕組みを複数配置できるようになります。

ただ、自分のentityに付いた同じ型も拾います。管理対象とManagerの型を分けるか、`C.Entity <> Entity`で除いてあげましょう。

検索結果を長くキャッシュすると、シーンの変化に追いつけず古くなる可能性があります。必要なときに探し直すほうが、食い違いが起きにくいです。4のキャッシュは、「ワールドに1つ」で寿命がセッションと同じものに限ります。

### 3. 参照の取り方は3通り（プロジェクトで1つに統一する）

| 方式 | 使いどころ |
|---|---|
| 祖先探索 | 自分が属する親（上位の機能・シーケンス等）を探す |
| ワールド探索 | ワールドに1つのサービス |
| `@editable Manager:entity` ＋ `Manager.GetComponent[...]` | 配置で明示的に紐付けたい場合（エディタで設定が必要） |

どれを使うかは、プロジェクトで1つに揃えておきます。

### 4. 結果をoptionでキャッシュ

```verse
var CachedRegistry:?registry_component = false
GetRegistry()<decides><transacts>:registry_component =
    if (C := CachedRegistry?) then C
    else:
        R := Entity.FindWorldSingleton[registry_component]
        set CachedRegistry = option{R}
        R
```

一度見つけたregistryを覚えておくコードです。覚えていればそれを返し、無ければ探して保存します。

### 5. 同じentityのcomponentへの依存は`<decides>`で示す

IDのように「同じentityのcomponentだけ」を前提にするものは、祖先探索で曖昧に決めないようにします。`Entity.GetComponent[T]`を`<decides><transacts>`で返せば、同じentityに無いときは失敗して、何も処理されません。

無いときにデフォルト値の`""`を返す作り方は使いません。「設定漏れ」なのか「空」なのか、区別できなくなるためです。

### 6. Registry component: ほかの機能からの問い合わせ窓口

ワールドに1つのregistryに、状態中かどうかを表す`[agent]logic`や、`[agent]runner`を持たせます。他の機能は`IsActive[Agent]`や`FindRunner[Agent]`で問い合わせます。

このとき、**registryが無ければ「該当なし」とみなして動く**ようにしておくと、配置しなくても壊れません。

mapから1件だけ除きたい場合は、そのキー以外を詰め直します。

```verse
Forget(Agent:agent):void =
    var Kept:[agent]runner = map{}
    for (Key -> Value : Runners, Key <> Agent):
        # map への set は失敗する可能性があるので if の条件に置く。成功するのでロールバックされない
        if (set Kept[Key] = Value) {}
    set Runners = Kept
```

### 7. 無い場合は従来動作へフォールバック

新しい仕組みは、「配置が無ければ今までと同じ」になるようにします。カテゴリが未配置なら旧スロットを使う、結果画面が未配置ならすぐ終了する、といった形です。

また、共通部品が上位の機能に依存しないように、上位が下位の関数を呼ぶ向きにします。

### 8. 必須の依存は、ダミーで初期化してErrで知らせる方法もある

`var M:manager_component = manager_component{Entity := entity{}}`でいったん初期化しておきます。そして開始時に、`set M = Entity.GetComponent[...] or Err("…がありません")`を実行します。

構成のミスにすぐ気付けますが、本番では避けます。`Err`は回復できない実行時エラーで、同じデバイスから始めたほかの処理も止まるためです（[並行処理の規則](../01_VerseLanguage/ConcurrencyRules.md)の10）。

### 9. 失敗したときは必ずログを出す

収集が0件だった、探索に失敗した、という分岐を空のままにすると原因が分かりません。必ずPrintを入れてください。

## やりがちな失敗

ワールド全体から`FindDescendantComponents`して、別の配置の同じcomponentを拾ってしまうことがあります。子孫を走査した順番をIndexとして使うのも危険で、エディタで並べ替えると結果が変わります。探索結果をキャッシュせず、毎フレーム全探索するのも避けましょう。

他のManagerの`OnBeginSimulation`や`OnSimulate`の初期化より後に動かしたくて、`Sleep(0.1)`で待つ書き方もあります。これでは順番は保証されません。

この場合は、相手に「準備できた」イベントを出してもらって、こちらはそれをAwaitします。[プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)の共通の原則3と、[04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)のリトライも参考になります。

## 関連
- [scene_eventのルーティング](SceneEventRouting.md)
- [プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)
- [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)
