# 抽象基底 component ＋ Kit（派生）パターン

> 要約: 機能の「枠」（流れ・ライフサイクル・後片付け）を抽象基底 component に持たせ、差分は protected の抽象メソッドとして派生（Kit）に書かせる。挙動の違いは enum ではなく「どの派生 component を付けるか」で表す。複数の実プロジェクトに共通する中心パターン。穴は 1 つが目安で、差分が 2 つ以上なら 8 のとおり component を分ける。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（節ごとに確かさを書く）

## 問題 / 背景
- enum や @editable の選択肢でモードを切り替えると、分岐が基底に溜まり、新しい種類を足すたびに Verse の改修が要る。
- 機能ごとに別々の書き方をすると、AI / 人がエディターで組み替えられる範囲が狭くなる。

## 解決策

### 1. 基底は `class<abstract><final_super>(component)`、差分は抽象メソッド
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

loop_component<public> := class<final_super>(component){}

step_base_component<public> := class<abstract><final_super>(component):
    @editable
    Order<public>:int = 0

    # 派生が埋める穴（テンプレートメソッド）
    RunStep<protected>(Loop:loop_component)<suspends>:void

    # 基底が持つ共通の流れ。穴を呼ぶ
    Execute<public>(Loop:loop_component)<suspends>:void =
        RunStep(Loop)

wait_step_component<public> := class<final_super>(step_base_component):
    RunStep<override>(Loop:loop_component)<suspends>:void =
        Sleep(3.0)
```
（型チェック済み・v44.00）
- 典型的な穴: ビューを作る / Widget を作る / 入力モードを返す / 生成物の占有範囲を返す / 生成物を作る・置く / 持ち手を決める / 装備中に動かす / 段階を実行する / 失敗を待つ / 狙いを決める / 本体を組む / 移動する / プレイヤー進入時の処理。
- 派生側の `<final_super>` は付けても付けなくてもよい。v43.00 の実行時は、有無にかかわらず、同じ基底の派生 2 つが 1 つの entity に付いた（片側だけ確認（v43.00））。「派生どうしは 1 entity に 1 つ」は型では保証されないので、基底のコメントとレベルの組み方で守る（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の 2b）。
- 穴には**契約**を決める: 「失敗待ちは失敗するまで戻らない」「移動は着くまで戻らない」「狙い決定が失敗したら対象なし」。契約で中心側のループを単純化する。

### 2. 違いは enum ではなく component の差し替えと entity の木の形で表す
- 「アイテムで発動」と「常に発動」の違い → アイテム用 Kit の component を付けるか、プレイヤー用 Kit の component を付けるか。
- 条件で振る舞いを変えたい → ノードごとに設定の違う component を置く。
- モードを足す → モードの entity・ノード・遷移を足すだけで、Verse は書き換えない。
- MCP / Python で組む前提なら、エディター専用の「継承クラスのインスタンス @editable」より、この component 差し替え方式のほうが自動化しやすい（[EditableDesign](EditableDesign.md) の 7）。

### 3. 2 軸 Kit で組み合わせる
中心 component は中身を知らず、同じ entity の抽象 component に委譲する。
| 中心 | 軸 1（1 つ） | 軸 2 |
|---|---|---|
| 照準系 | 狙い方（`FindAim<decides>`） | 反応（複数可: ダメージ・色…） |
| 経路系 | 見た目（`BuildBody`） | 動き方（`Travel<suspends>`） |

異なる機能の連携も component を付けるだけで成立させる（例: 経路の本体にマーカー component を付けると、照準系がそれを追う）。

### 4. 子 component による composition でアクションを増やす
インタラクト・購入・スケジュールなど「起点」を 1 つ作り、実際の処理は子孫の action 基底 component 群を呼ぶ。新しいアクションは、子 component を足すだけで増える（[EventHubAndActionPlugins](EventHubAndActionPlugins.md)）。

### 5. interface ＋ factory で種類を増やす（component にしない場合）
component ではなくランタイムのオブジェクトで種類を分けたいときは、`interface` に `Show(P)` / `AwaitFinished(P)<suspends>` などを定義し、`Create...(Type)` の `case` で実装を返す。「新しい種類は、この interface を実装したクラスを足す」とコメントに書く。

### 6. 動作本体を component ではなく `class<unique>` のランナーにする
同じ動き（1 人分の操作など）を「アイテム版」と「常時版」の 2 つの component から使う場合、中身を `class<unique>` のランナー（設定 / Listener interface / Host entity / Agent を受け取り `Run()<suspends>` する）に切り出す。停止は、呼んだ側の `race` と `defer` で行う。

### 7. アクセス指定子の使い分け
| 対象 | 指定子 |
|---|---|
| 機能内ヘルパー拡張関数 | `<internal>`（同じ System の Kit サブモジュールからも見える） |
| 派生に実装させる穴 | `<protected>`（抽象） |
| 状態 | `<private>`（読み取りだけ公開は `var<private> X<public>`） |
| エディター公開設定 | `<public>` ＋ `@editable` |
| component | 基本 `<final_super>` |
| 実行時にだけ作るクラス | `class<unique><internal>`（コンストラクターだけ内部、型は公開のまま → [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md) の 6） |

### 8. 継承は 1 段まで。「中身」と「いつ・だれに」は別 component に分ける（composition）（未検証）
抽象基底 → 具象の 1 段は 1 で使う。それ以上の段（抽象 → 抽象 → 具象）や、基底に流れを書いて派生にいくつもの protected フックを埋めさせる形は避け、次で代える。型チェックが通ることは確認したが、実機では未確認。
- **振る舞い component ＋ 付与 component**: 能力なら、中身は能力の component の派生が `RunFor(Agent:agent)<suspends>:void` だけを持つ。「全員に開始時」「アイテムの持ち主に」「条件を満たす間」は、同じ entity に置く付与 component がそれぞれ決める。中身の component は付与の仕方を知らない。「アイテム基底」「入力基底」を継承させてモードを分けない。
- **1 人ずつの view は基底ではなくフィールド**: プレイヤーごとの view entity を作る component は、抽象 attachment 基底を継承する代わりに、view を管理する部品をフィールドで持ち、slot の下に普通の component の view を作る（→ [PerPlayerEntityPattern](PerPlayerEntityPattern.md) 方式 C）。
- **listener interface を実装させない**: 受け取り側に interface を実装させて登録する形より、コールバック（関数値）か `listenable` を渡す。公開イベントは「private の `event` ＋ public の `MakeProxyListenable`」（→ [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md) の 3）。
- 6 のランナーも同じ考え方: 中身を component から切り出し、付け外しできる component から呼ぶ。
- 1 の抽象基底は「中身を 1 つだけ書かせる」ときに限る。差分が 2 つ以上あるなら、軸ごとに component を分ける（3 の 2 軸 Kit）。

### 9. 場所・種類の指定が必須の component は「抽象＋場所ごとの派生」にする（片側だけ確認（v43.10。配置を差し替えたあと、ゲーム内で確認））
- `@editable Area` のように場所を選ばせる汎用 component は、設定し忘れと決め打ちを生む。例: ある component が、閉じるときに「区画 A へ戻す」を決め打ちしていて、区画 B に置いたものまで、閉じると区画 A に戻された。
- 仕組みだけの抽象クラスにし、場所を返す関数を本体なしで宣言する。配置するのは場所ごとの派生（区画 A 用、区画 B 用）で、戻り先も派生が返す。
- 同じ考えで、「対で呼ぶもの（付けたら外す）」「空文字 = 未設定」「手打ちの文字列 ID」「enum を足したときの case 漏れ」を洗い出し、「被害の大きさ × 忘れやすさ」で優先度を付ける。
- 移行は 2 段階。前半: 派生を足す（基底はまだ置ける）→ 配置を MCP で差し替える。後半: 基底を `<abstract>` にして `@editable` を消す。手順は [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md) の 6。

### 10. 基底は共通の流れだけを持ち、派生の種類で分岐しない（ビルドで確認（v43.10））
- 直した例: 基底がキャストで派生の種類を見分けて分岐していた → 派生が override するフックにした。基底が「派生が `<final>` で決めている値」を実行時に聞き直して分岐していた（「操作できる画面か」のような判定）→ 並びの世話をする中間の派生クラスへ移し、基底は空のフックと共通の処理だけにした。全派生が override 済みの基底の中身 → 宣言だけにした。
- 自動検出（基底が派生名を知っている / 派生が決める値で分岐 / 1 つの派生だけが使う持ち物 / 全派生が override / 誰も読まない `@editable`）は、当たりを付けるだけ。全派生が override していても、`(super:)` を呼んでいれば中身は生きている。「誰も読まない」設定も、持ち主側が読んでいることがある。重複に見えた 2 つの欄が、別の用途で両方使われていたこともある（配置の値を MCP で読んで判断する）。

### 11. 状態別のサブクラスにして、モード切り替えの設定をなくす（ビルドで確認（v43.10））
- 「設定値でモードを切り替える 1 つの component」より、「component そのものが状態を表すサブクラス」を並べる（例: HUD の隠し方ごとの派生）。`@editable` が要らず、配置の取り違えも減る。設定を変えたい場所のために、`@editable` 版を 1 つ残してもよい（柔軟版 / 固定版）。

## アンチパターン
- 基底に enum `Mode` を置き、`case` で全種類を書く。
- 抽象 → 抽象 → 具象のように継承を 2 段以上重ねる。基底の流れに protected フックを増やして、派生に穴埋めさせる（イベントの購読か、同じ entity の別 component に分ける）。
- 抽象フック間の受け渡しを `var Pending...` で行い、基底のフック呼び出し順に依存する（基底の流れを変えると壊れやすい）。フック間の値は引数・戻り値で渡す。未検証（壊れやすさは推測）。
- override のつもりで `<private>` を付け、基底の `<public>` と食い違って別メソッドになる（エラーにならず、呼ばれない）。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [EditableDesign](EditableDesign.md)
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
