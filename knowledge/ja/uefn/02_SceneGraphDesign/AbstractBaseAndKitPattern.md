# 抽象クラスの component ＋ Kit（派生）パターン

> 要約: モードを`enum`で切り替えていたら基底の`case`がどんどん増えてきた、という人向けに、抽象クラスの基底と派生（Kit）で分ける形を紹介します。
> 対象: UEFN v43.00

`enum`や`@editable`の選択肢でモードを切り替えると、分岐が基底に溜まっていきます。新しい種類を足すたびに、Verseを直すことになります。また、機能ごとに書き方がバラバラだと、AIや人がエディタで組み替えられる範囲も狭くなります。

そこで、流れ・ライフサイクル・後片付けといった機能の「枠」は、抽象クラスのcomponentに持たせます。違うところだけを、派生（Kit）に書いてもらうわけです。

## 組み立て方

### 1. 基底は`class<abstract><final_super>(component)`、差分は抽象メソッド
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

loop_component<public> := class<final_super>(component){}

step_base_component<public> := class<abstract><final_super>(component):
    @editable
    Order<public>:int = 0

    # 派生が中身を書く関数（テンプレートメソッド）
    RunStep<protected>(Loop:loop_component)<suspends>:void

    # 基底が持つ共通の流れ。派生が書いた RunStep を呼ぶ
    Execute<public>(Loop:loop_component)<suspends>:void =
        RunStep(Loop)

wait_step_component<public> := class<final_super>(step_base_component):
    RunStep<override>(Loop:loop_component)<suspends>:void =
        Sleep(3.0)
```
（型チェック済み・v44.00）

基底がExecuteという共通の流れを持っていて、中身のRunStepだけを派生が書きます。

派生に書かせることが多いのは、次のような処理です。

- ビューを作る、Widgetを作る、入力モードを返す
- 生成物の占有範囲を返す、生成物を作る・置く
- 持ち主を決める、装備中に動かす、段階を実行する
- 失敗を待つ、狙いを決める、本体を組む、移動する、プレイヤー進入時の処理

派生側の`<final_super>`は、付けても付けなくても大丈夫です。v43.00では、有無にかかわらず、同じ基底の派生2つが1つのentityに付きました。

そのため「派生どうしは1entityに1つ」は、型では保証されません。基底のコメントと、レベルの組み方で守ってあげます（[同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)の2b）。

また、派生が書く関数には決まりを作っておきましょう。「失敗待ちは失敗するまで戻らない」「移動は着くまで戻らない」「狙い決定が失敗したら対象なし」といったものです。決まりがあると、呼ぶ側のループを単純にできます。

### 2. 違いはcomponentの差し替えとentityの親子の形で表す
「アイテムで発動」と「常に発動」を分けたい場合は、`enum`を使いません。アイテム用Kitのcomponentを付けるか、プレイヤー用Kitのcomponentを付けるかで表します。

条件で振る舞いを変えたいときは、ノードごとに設定の違うcomponentを置きます。モードを足すのも、モードのentity・ノード・遷移を足すだけで、Verseは書き換えません。

MCPやPythonで組むなら、エディタ専用の「継承クラスのインスタンス@editable」より、この差し替え方式のほうが自動化しやすいです（[@editableの設計](EditableDesign.md)の7）。

### 3. 2軸のKitで組み合わせる
| 中心 | 軸1（1つ） | 軸2 |
|---|---|---|
| 照準 | 狙い方（`FindAim<decides>`） | 反応（複数可: ダメージ・色…） |
| 経路 | 見た目（`BuildBody`） | 動き方（`Travel<suspends>`） |

中心のcomponentは中身を知らないまま、同じentityの抽象componentに任せます。

違う機能同士の連携も、componentを付けるだけで作れます。たとえば、経路の本体にマーカーのcomponentを付けると、照準のcomponentがそれを追いかけます。

### 4. アクションは子componentを足して増やす
インタラクト、購入、スケジュールなどの「起点」を1つ作ります。実際の処理は、子孫にあるactionの基底componentたちを呼びます。

新しいアクションは、子のcomponentを足すだけです（[起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md)）。

### 5. componentにしない場合はinterfaceとfactory
componentではなく、ランタイムのオブジェクトで種類を分けたいこともあります。その場合は`interface`に`Show(P)`や`AwaitFinished(P)<suspends>`などを定義して、`Create...(Type)`の`case`で実装を返します。

「新しい種類は、このinterfaceを実装したクラスを足す」と、コメントに書いておきましょう。

### 6. 動作の本体を`class<unique>`のランナーにする
1人分の操作のような同じ動きを、「アイテムで発動するcomponent」と「常に発動するcomponent」の両方で使いたい場合があります。そのときは、中身を`class<unique>`のランナー（処理を実行するだけのクラス）に切り出します。

ランナーは、設定・Listenerのinterface・Hostのentity・Agentを受け取って、`Run()<suspends>`します。止めるのは、呼んだ側の`race`と`defer`です。

### 7. アクセス指定子の使い分け
| 対象 | 指定子 |
|---|---|
| 機能内のヘルパー拡張関数 | `<internal>`（同じSystemのKitサブモジュールからも見えます） |
| 派生に実装させる関数 | `<protected>`（抽象） |
| 状態 | `<private>`（読み取りだけ公開するなら`var<private> X<public>`） |
| エディタ公開の設定 | `<public>`と`@editable` |
| component | 基本は`<final_super>` |
| 実行時にだけ作るクラス | `class<unique><internal>`（コンストラクターだけ内部で、型は公開のまま → [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md)の6） |

### 8. 継承は1段まで。「中身」と「いつ・だれに」は別componentに分ける
抽象クラスから、そのまま使えるクラスを1段だけ派生させる場合は、1の形にします。それより深い段（抽象 → 抽象 → 使うクラス）や、基底に流れを書いて派生にいくつものprotectedフックを埋めさせる形は避けましょう。代わりに、次の形にします。

能力の場合、能力のcomponentの派生が持つのは`RunFor(Agent:agent)<suspends>:void`だけです。「全員に開始時」「アイテムの持ち主に」「条件を満たす間」は、同じentityに置く付与componentがそれぞれ決めます。中身の側は付与の仕方を知らないので、「アイテム基底」「入力基底」を継承してモードを分ける必要はありません。

プレイヤーごとのview entityを作るcomponentは、抽象のattachment基底を継承しません。代わりに、viewを管理する部品をフィールドで持って、slotの下に普通のcomponentのviewを作ります（[プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)の方式C）。

受け取り側にlistenerのinterfaceを実装させて登録するより、コールバック（関数値）か`listenable`を渡しましょう。公開するイベントは「privateの`event`とpublicの`MakeProxyListenable`」にします（[01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)の3）。

6のランナーも同じ考え方で、切り出した中身を、付け外しできるcomponentから呼びます。1の抽象クラスは「中身を1つだけ書かせる」ときに限るのがオススメです。差分が2つ以上あるなら、3のように軸ごとにcomponentを分けます。

### 9. 場所や種類の指定が必須なら「抽象＋場所ごとの派生」にする
`@editable Area`のように場所を選ばせる汎用componentは、設定し忘れと決め打ちを生みがちです。たとえば、閉じるときに「区画Aへ戻す」と決め打ちしたcomponentでは、区画Bに置いたものまで、閉じると区画Aに戻されてしまいます。

この場合は、仕組みだけの抽象クラスにして、場所を返す関数は本体なしで宣言します。配置するのは区画A用、区画B用といった派生で、戻り先も派生が返します。

同じように、「セットで呼ぶもの（付けたら外す）」「空文字 = 未設定」「手打ちの文字列ID」「`enum`を足したときの`case`漏れ」も洗い出してみてください。「被害の大きさ × 忘れやすさ」で優先度を付けると整理しやすいです。

移行は2段階で進めます。

1. 派生を足して（基底はまだ置ける状態で）、配置をMCPで差し替えます。
2. 基底を`<abstract>`にして、`@editable`を消します。

詳しい手順は[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)の6を見てください。

### 10. 基底は共通の流れだけを持ち、派生の種類で分岐しない
基底がキャストで派生の種類を見分けて分岐している所は、派生がoverrideするフックに直します。

また、派生が`<final>`で決めている値を、基底が実行時に聞き直して分岐することもあります。「操作できる画面か」のような判定です。こうした処理は、並べ方を受け持つ中間の派生クラスへ移して、基底は空のフックと共通の処理だけにします。すべての派生がoverrideしている関数は、基底では宣言だけにします。

こうした所は自動で探すこともできます。基底が派生名を知っている、派生が決める値で分岐する、1つの派生だけが使うフィールドがある、全派生がoverrideしている、誰も読まない`@editable`がある、といった条件です。

ただ、これは当たりを付けるだけにしてください。全派生がoverrideしていても、`(super:)`を呼んでいれば基底の中身も使われています。「誰も読まない」設定は持ち主側が読んでいることがありますし、重複に見える2つの欄が別の用途で両方使われていることもあります。配置の値をMCPで読んで判断します。

### 11. 状態別のサブクラスにして、モード切り替えの設定をなくす
設定値でモードを切り替える1つのcomponentより、component自体が状態を表すサブクラスを並べるのがオススメです。たとえば、HUDの隠し方ごとに派生を作ります。

`@editable`がいらなくなり、配置の取り違えも減ります。設定を変えたい場所のために、`@editable`で切り替えるcomponentを1つ残して、動きが決まっているサブクラスと使い分けても大丈夫です。

## やりがちな失敗
基底に`enum`の`Mode`を置いて、`case`で全種類を書いてしまうことです。継承を抽象 → 抽象 → 使うクラスのように重ねたり、基底の流れにprotectedフックを増やしたりするのも同じです。イベントのサブスクライブか、同じentityの別componentに分けましょう。

抽象フック同士の受け渡しを`var Pending...`で行うと、基底がフックを呼ぶ順番に依存してしまいます。値は引数と戻り値で渡します。

もう1つは、overrideのつもりで`<private>`を付けて、基底の`<public>`と食い違うことです。別のメソッドになってしまい、エラーも出ないまま呼ばれません。

## 関連
- [同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)
- [@editableの設計](EditableDesign.md)
- [起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md)
- [プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)
- [01_VerseLanguage/AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md)
- [01_VerseLanguage/CustomEventsAndAwaitLoops](../01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
