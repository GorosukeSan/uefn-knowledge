# Manager / Registry の探し方と依存の表明

> 要約: 「世界に 1 つ」のサービス（プレイヤー管理・グリッド・レジストリ等）と「祖先の持ち主」を探す汎用関数を 1 か所に置き、結果をキャッシュする。依存は `<decides>` で表明し、無い場合の挙動（失敗・フォールバック）を明示する。`first` は 1 行形だと 3514 / 3502 / 3547 / 3598、失敗コンテキスト外のブロック形だと 3512 になる。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 探索関数を各所に書くと、範囲（ワールド全体か子孫か）や失敗時の扱いがばらつく。
- `FindDescendantComponents` の返り値の順は未規定（digest の宣言）。同種の Manager が複数あるとどれが返るか分からない。
- `FindDescendant*` は**起点の entity 自身も結果に含む**（digest の宣言）。Manager が自分と同じ型を集めると自分も入る。
- 収集型の設計は「基底を継承していない」「entity が親の子孫にない」のどちらでも**エラーなしで何も起きない**。

## 解決策

### 1. 汎用探索関数を共通モジュールに集約
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# 自分 → 親へ再帰
(E:entity).FindComponentUpward<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    if (C := E.GetComponent[T]) then C
    else E.GetParent[].FindComponentUpward[T]

# SimulationEntity 配下の最初の 1 つ（世界に 1 つ前提のサービスロケーター）
(E:entity).FindWorldSingleton<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    first (C : E.GetSimulationEntity[].FindDescendantComponents(T)):
        C
```
（型チェック済み・v44.00）
- **`first` はブロック形だけ使える**（ビルドで確認（v43.00））。1 行形 `first (C : Candidates): C` は関数の定義として読まれ、3514（予約語 `first` は定義名に使えない）と 3502 / 3547 / 3598 になる（`option{}` の中、`if` の束縛、フィルター付きでも同じ）。ブロック形は `<decides>` の式なので失敗コンテキストの外に書くと 3512、`<decides>` 関数の本体や `option:` の中なら通る。戻り値は要素の型そのもの（`?int` ではない）。上の関数は `<decides>` なので本体が失敗コンテキストになり、ブロック形がそのまま通る。1 行形（`first (C : ...): C`）は書かない。
- 名前付きの入口（`GetParentFeature[]` など）は可読性のため 1 行ラッパーとして残してよい。
- ワールド探索は「世界に 1 つ」の前提でのみ使う。

### 2. 登録・収集の範囲は自分の子孫に限る
Manager が管理対象を集めるときは `Entity.FindDescendantComponents` に限定し、ワールド全体から誤って拾わない。同じ仕組みを複数配置できる。自分の entity に付いた同じ型も拾うので、管理対象と Manager の型を分けるか、`C.Entity <> Entity` で除く。
- 検索結果を長くキャッシュすると、シーンの変化に追随できず古くなりうる。必要なときにクエリし直すほうが整合しやすい（4 のキャッシュは「世界に 1 つ」で寿命がセッションと同じものに限る）。

### 3. 参照の取り方は 3 通り（プロジェクトで 1 つに統一する）
| 方式 | 使いどころ |
|---|---|
| 祖先探索 | 自分が属する親（上位の機能・シーケンス等）を引く |
| ワールド探索 | 世界に 1 つのサービス |
| `@editable Manager:entity` ＋ `Manager.GetComponent[...]` | 配置で明示的に紐付けたい場合（エディターで設定が必要） |

### 4. 結果を option でキャッシュ
```verse
# 断片
var CachedRegistry:?registry_component = false
GetRegistry()<decides><transacts>:registry_component =
    if (C := CachedRegistry?) then C
    else:
        R := Entity.FindWorldSingleton[registry_component]
        set CachedRegistry = option{R}
        R
```

### 5. 同居依存は `<decides>` で要求する
ID など「同じ entity の component のみ」を前提にするものは、祖先探索で曖昧に決めず `Entity.GetComponent[T]` を `<decides><transacts>` で返す。同居していなければ失敗 → 処理しない。既定値 `""` を返す版は「設定漏れ」と「空」を区別できないので使わない。

### 6. Registry component: 機能横断の問い合わせ口
世界に 1 つの registry が `[agent]logic`（状態中か）や `[agent]runner` を持ち、他機能は `IsActive[Agent]` / `FindRunner[Agent]` で問い合わせる。**registry が無ければ「該当なし」とみなして動く**ようにすると、配置しなくても壊れない。map から 1 件除くにはそのキー以外を詰め直す。
```verse
# 断片
Forget(Agent:agent):void =
    var Kept:[agent]runner = map{}
    for (Key -> Value : Runners, Key <> Agent):
        # map への set は失敗しうるので if の条件に置く。成功するので巻き戻らない
        if (set Kept[Key] = Value) {}
    set Runners = Kept
```

### 7. 無い場合は従来動作へフォールバック
新しい仕組みは「配置が無ければ従来と同じ」に倒す（カテゴリ未配置なら旧スロット、結果画面未配置なら即終了等）。共通部品が上位機能に依存しないよう、上位が下位の関数を呼ぶ向きにする。

### 8. 必須依存をダミー初期化 ＋ Err で表明する手もある
`var M:manager_component = manager_component{Entity := entity{}}` で初期化し、開始時に `set M = Entity.GetComponent[...] or Err("…がありません")`。構成ミスに即気付けるが、本番では避ける（未検証）。

### 9. 失敗分岐は黙らせない
空の失敗分岐には必ず Print を入れる（収集が 0 件、探索失敗）。

## アンチパターン
- ワールド全体から `FindDescendantComponents` して、別配置の同種 component を拾う。
- 子孫の走査順を Index として使う（エディターで並べ替えると結果が変わる）。
- 探索結果をキャッシュせず毎フレーム全探索する。
- 他の Manager の `OnBeginSimulation` / `OnSimulate` の初期化より後に動かしたくて `Sleep(0.1)` で待つ（順番の保証にならない）。相手が「準備できた」イベントを出し、こちらはそれを Await する（→ [PerPlayerEntityPattern](PerPlayerEntityPattern.md) 共通の原則 3、[04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md) のリトライ）。

## 関連
- [SceneEventRouting](SceneEventRouting.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)
