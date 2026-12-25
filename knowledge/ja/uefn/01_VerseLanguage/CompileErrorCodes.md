# コンパイルエラー番号と回避策（早見表）

> 要約: ビルドで番号とエラー文が出たけれど原因が分からない、というときに番号で探せる、意味と直し方の一覧です。
> 対象: UEFN v44.10（3512 の `<predicts>` と 3600 の `timeline_element_point`。ほかは v43.00〜v44.00）

## この表の使い方

3502、3506、3512、3532、3588、3593のように、出た番号でページ内を検索してください。詳しい話は、それぞれのトピックのページにあります。載っていない番号は、エラーメッセージの文で検索してみてください。

エラー文を読んでも原因が分かりにくいものは多いです。特に名前の衝突（3532 / 3588）とinternalのモジュール（3593）は、プロジェクトの構成に原因があるので、コードを眺めても分かりません。

## 番号ごとの原因と直し方

### 0. 表示の形と構文エラー

エラーは`ファイル(行,列,行,列): Verse compile error V3510: <メッセージ>`のような形で表示されます。番号の前に`V`が付きます。

構文エラーが残っていると、ほかのエラーは出てきません。そのため、まず3100などの構文エラーから直しましょう。最初のビルドで構文エラーが1件だけ出て、直して再ビルドしたら他のエラーが出てきたことがあります。1回目の結果だけで「エラーは1件」と考えないようにしてください。

### 1. よく遭遇するもの

| 番号 | 典型原因 | 直し方 | 詳細 |
|---|---|---|---|
| 3005（モジュール名が不正） | Verseのフォルダ名を数字で始めたとき（`invalid module name '01_…'`） | フォルダ名を英字で始めます（`Z01_…`） | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3502**（未実装の言語機能） | 「文法上はありえるが、まだサポートされていない書き方」の総称で、原因はいくつかあります。(a) moduleスコープの`weak_map(player, X)`のXがpersistableでない (b) moduleスコープの単純な型の`var` (c) 関数の中でのenum定義 (d) クラスや関数の中でのクラス定義 (e) 永続化するvarの数の上限超過（`Only 6 persistent 'var's allowed`はプロジェクト全体で6個まで。値がクラスでない永続weak_mapが4個以上でも出ます） (f) フィールドの初期値で、後ろに宣言したフィールドを参照した（`The referenced field … must be declared before`。`XxxEvent:listenable(t) = MakeProxyListenable(XxxEventInternal)`をInternalより前に書いた場合など） | 置き場所（module / class / 関数内）を変えるのが基本です。(a)は`weak_map(session, [player]X)`にし、(e)は保存データをpersistableクラスにまとめます。(f)は参照される側を先に宣言します | [weak_mapのキー選び](WeakMapScopes.md), [制御構文の落とし穴](ControlFlowPitfalls.md), [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md) |
| **3506** | (0) v44.00で削除されたAPI（`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`、`fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`、`weighted_loot_pool.Options`など。Unknown identifier / Unknown memberになります。[UEFNバージョン更新時のVerse API移行](VersionMigration.md)） (a) `@available`付きの新しいAPIを、それより前のバージョンでアップロードしたプロジェクトで使った（下の注） (b) `player.IsValid`（存在しません） (c) `if (X := ...)`で定義したXを、条件が成功した側の外で使った (d) `generator(...)`に`Length`を書いた（generatorにはありません） (e) WBPのVerseフィールドが、プロジェクトを開き直すと生成クラスから消えた（`Unknown member ... in <WBP>_entity`） | (a) 最新のUEFNでアップロードし直します (b) `Player.IsActive[]`を使います (c) 条件が成功した側の中で使います (d) forの中で数えます (e) エディタ上の操作では戻りませんでした。文言はWBPに直接書いておきます（[03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)） | [自前eventの待ち方](CustomEventsAndAwaitLoops.md), [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md), [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md) |
| **3509** | 汎用関数の型引数に「タグの型」と「個別のデバイスの型」の2つを取り、推論の結果が合わない型になった | 個別の型へのキャストは呼び出し側で行います | [クラス・型の設計](ClassAndTypeDesign.md) |
| **3512** | no_rollbackやsuspendsの関数を、ifの条件・`<transacts>`・`option{}`の中で呼んだとき。引数付きの`<localizes>`を`<transacts>`内で呼んだとき。rationalの引数に`0/1`のような割り算（失敗する可能性がある除算）を書いたとき。int同士の`/`を失敗コンテキストの外に書いたとき（intの割り算は失敗する可能性があります）。module直下の定数に`array{ some_struct{...} }`を書いたとき。`<predicts>`関数で、`dictate:`の外から普通の`var`を書いたとき（「data access has the 'dictates' effect」）や、`<predicts>`でない関数を呼んだとき（「calls a function … that has the 'transacts' effect」） | 結果をいったんローカルに受けてから判定します。生成は失敗コンテキストの外へ出します。rationalの引数には整数の`0`をそのまま渡します。intの割り算は`if (Q := A / B)`などの中で行います。構造体の配列は関数の中で組み立てて返し、その関数はforの条件や失敗コンテキストの外で呼びます。`<predicts>`では、普通の`var`への書き込みを`dictate:`の中へ移し、`dictate:`の外からは`<predicts>`の関数だけを呼びます（[エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)の9） | [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md) |
| **3532**（定義の衝突） | 自分で定義した名前（列挙子`Round`など）が、スコープ内の別の定義（標準関数`Round()`）とぶつかったとき。`Log`という名前の変数・クラス・フィールドも`/Verse.org/Verse`の`Log`関数とぶつかります（3588と一緒に出ます） | 定義する側の名前を変えます（`RoundNumber`） | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3588**（参照の曖昧さ） | 使った場所で名前の候補が複数あるとき。フィールド名やローカル名が、アセットのモジュール名（`Animations`, `Character`, `UI`）やクラスのフィールドと同じ場合です。別の親フォルダの下に同じ名前のSystemフォルダ（例: テスト用の`_Test/FooSystem/`）があって、`using { FooSystem }`の候補が2つになる場合もあります。また、自分の`UI`モジュール（フォルダ）を参照するファイルで`using { /Verse.org/SceneGraph }`もしていると、v44.00でSceneGraphに入った`UI`モジュールとぶつかります（`using { UI.Sub }`でも`UI.Sub.X`でも。v43.12まではぶつかりませんでした） | 使う側で`(/Fortnite.com/Input:)Character.X`のように完全修飾するか、名前を変えます。テスト用フォルダは`FooSystemTest`のように別の名前にします。`UI`の衝突は親モジュールから書く（`using { Parent.UI.Sub }`）か、プロジェクト自身のモジュールからの相対パスで書きます（アカウント名を含むパスは書きません）。この衝突は、UEFNの外で動かす型チェッカーでは出ません（空のモジュールはダイジェストに載らないためです） | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3593** | (a) v42まで: 別フォルダのアセット（UMG, VFX, Geometry, Texture）をVerseから参照した（internal module） (b) `<epic_internal>`のAPIを呼んだ（例: v43.00の`task.Cancel`。v44.10のdigestには無く、3506になります）。`<epic_internal>`のattributeクラスを`@export_metadata`のように書いても同じで、メッセージは「Invalid access of epic_internal class」です (c) `class<internal>`のフィールドを`<private>`にした（「Data member … less accessible than the constructor」） (d) `<public>`の関数の引数や戻り値に、アセットの生成クラス（MI・メッシュ）を使った（生成クラスはプロジェクトに`<scoped>`なのでpublicにできません。`<internal>`にするとビルドは通ります） (e) classの`<private>` / `<protected>`のメンバーや、`<public>`を付けていない（internalの）ものを外から使った（「Invalid access of private / protected / internal data」） | (a) アセットは動かさず、公開用のmoduleファイルで`Folder<public> := module:`を宣言します（[別管理のフォルダのアセットをVerseから使う](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)） (b) 使えません。taskを止めたい場合は停止eventとraceさせます (c) フィールドの公開範囲をコンストラクター以上にします（`var<internal> X<public>`など） (d) その関数を`<internal>`にします。publicな型のprivateフィールドに持つのは問題ありません (e) 公開範囲を見直します | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md), [eventとtaskの意味](EventAndTaskSemantics.md), [アクセス指定子](AccessSpecifiers.md) |
| **3678** | 型を受け取るクラス（`box(t:type) := class`）に`<castable>`を付けたとき。`component`・`entity`・`tag`のような`<castable>`の付いたクラスを、型を受け取るクラスで継承したときも同じです | 型を受け取るクラスは`<castable>`無しで作り、componentのフィールドに持たせます | [castable](../../verse-language/castable.md) |
| **3680**（componentの継承） | componentの派生の基底に`<final_super>`が無いとき。componentを直接継承するクラスには`<final_super>`が必要です | 基底を`class<final_super>(component)`にします。その派生には付けても付けなくても大丈夫です | [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| **3582** | フィールドの初期値（デフォルト値）で関数を呼んだとき（"divergent calls cannot define data-members"）。`<computes>`の関数でも同じです。例外として、`MakeProxyListenable`のような標準の`<converges>`関数は初期値に書けます（クラスの初期化の2） | `block:`か`<constructor>`で入れます | [クラスの初期化](ClassInitialization.md) |
| **3600** | アーキタイプ`X{}`で、デフォルト値の無いフィールドを渡していないとき（WBPのVerseフィールドにデフォルト値が無い場合など）。`timeline_element_point`を`Time`なしで作ると「Object archetype must initialize data member `Time`」になります（[timerとplayable](TimerAndPlayable.md)） | フィールドにデフォルト値を書くか、生成するときに渡します | [クラスの初期化](ClassInitialization.md) |
| **3604** | 属性は正しいのに、その場所では使えないとき（例: `@editable`に`castable_subtype(...)`） | `concrete_subtype(...)`にします | [クラス・型の設計](ClassAndTypeDesign.md) |
| **3662** | `<persistable>`クラスに、`entity`や`concrete_subtype(entity)`などのpersistableでない型を入れた | 文字列IDなどで保存して、復元するときに対応表から元の値を探します | [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md) |
| Linker task graph cycle（リンク段階のエラー。番号なし） | persistableのデフォルト値に、同じモジュールの定数を書いた | デフォルト値をリテラルにします | [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md) |
| 同名.verseでコンパイルエラー | フォルダが違っても、同じファイル名の.verseがある | プロジェクト全体で一意の名前にします（大文字小文字は区別せずに照合されます） | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| 同名関数の二重定義 | 別のファイルに同じシグネチャの関数がある（例: `ToMessage`） | 共通モジュールに1つだけ置くか、`<internal>`で隠します | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| 9002（実行時リンクを完了できない） | `<suspends>`の関数の名前が、末尾の数字だけ違う（`Case_0`と`Case_1`）。`Found existing type 'task_…' that is already being created`と一緒に出ます。型チェックでは見つからず、エディタのビルドで出ます | 名前の末尾を英字にします | — |
| `<suspends><decides>`不可（3656） | 待ってから成否を返そうとした。`Await`をifの条件に書くと3512になります | `logic` / `?T` / `result`を返します。Awaitの結果はローカルに受けてから判定します | [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md) |
| `do:`内の失敗する可能性がある式 | `do:`に失敗する可能性がある式を書いた | forの条件かifへ移します | [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md) |

3532と3588は似ていますが、見る場所が違います。3532は定義する側（新しく書いた名前がぶつかる）、3588は使う側（参照が1つに決まらない）です。直し方は、どちらも改名か完全修飾です。

先ほどの通り、3100が出るとほかのエラーが隠れることがあります。ファイルを分けて再ビルドして、1回の結果で全部拾えたと思わないようにしてください。

3506の(a)についての注です。v43.00では`event(t)`が`listenable(t)`を継承し、`Subscribe(...)<transacts>:cancelable`もあります（`@available{MinUploadedAtFNVersion := 4300}`）。v43以降にアップロードした島では、ここで3506にはなりません。`event(int)` / `event()`のSubscribeと、`listenable(int)`への代入もビルドを通ります。v42までは、自前の`event(t)`に`Subscribe`を書くと3506（Unknown member）でした。

v42のProgression API（`progress_quest_objective`、`JoinQuest`）を使うコードは、v43.00で3506 / 3600 / 3509になります（[UEFNバージョン更新時のVerse API移行](VersionMigration.md)）。また、v44.00ではUIとSpatialMathの両方をusingすると、vector2の演算が3518になります。こちらは下の2の3518を見てください。

### 2. 型・呼び出しのエラー

| 番号 | 意味 | 典型的な原因と直し方 |
|---|---|---|
| 3511 | `[]`と`()`の使い分けが違う | `<decides>`関数は`F[]`、通常の関数は`F()`で呼びます |
| 3514 | 予約語`first`を定義名に使った。`first (C : Candidates): C`の1行形は関数の定義として読まれ、3502 / 3547 / 3598も一緒に出ます（`option{}`の中、`if`の条件での変数の定義、フィルター付きでも同じです）。定義できない演算子名（`operator'<'`、`operator'+='`、`operator'and'`、`prefix'+'`、`operator'^'`など。定義できるのは2項の`+` `-` `*` `/`と`prefix'-'`だけです）でも3514になります | `first`は予約語なので、v44.00時点では自分の関数や変数の名前に使いません。この名前の式を書くときはブロック形（次の行に`C`）にします。演算子は名前付きの関数にします（[オーバーロードの規則](OverloadRules.md)） |
| 3518 | オーバーロードが曖昧 | 引数の型をはっきりさせる（`0.0`と`0`）か、`X.(base:)F()`と修飾します。v44.00では、1つのファイルで`/UnrealEngine.com/Temporary/UI`と`/UnrealEngine.com/Temporary/SpatialMath`を両方usingすると、vector2 / vector2iの`Distance` `Lerp` `DotProduct` `ToString`などと、`+` `-` `*` `/`単項`-`が3518になります。片方のusingを外す（UIだけでvector2は使えます）か、`(/UnrealEngine.com/Temporary/UI:)Distance(A, B)`と修飾してください（[2系統のSpatialMath](SpatialMathTypes.md)の8） |

### 3. 制御フロー・並行処理のエラー

| 番号 | 意味 | 直し方 |
|---|---|---|
| 3534 | returnの中にreturnを入れ子にした。関数の最後の式が`race`で、その中の処理に`return`を書いたときにも出ます | raceの値をいったん変数で受けてから返します。raceの中にreturnは書きません |
| 3556 | `branch`の中で`return` / `break`を書いた（`return and break are disallowed in branch`） | フラグや結果の値で外へ伝えます |
| 3581 | `break`は`loop`の中でしか使えません（`break is not in a breakable context`）。loopの中のraceに書いたbreakも3581です（raceなどの並行処理の式の中は、loopの外として扱われます） | forの途中で抜けたいときは、失敗やフラグで代用します。raceなどの結果を受けてから、外でbreakします |
| 3538 | syncの中に、中断する可能性がある処理が1つしかない。または、`<decides>`関数を直接spawnした | 順番に書くか、suspendsの関数で包みます |
| 3552 | loop / forの本体にrush / branchを直接書いた | suspends関数に切り出します |

ちなみに、race / rush / syncの中に直接書いた`return`は、v43.00のビルドでは通ります（[並行処理の規則](ConcurrencyRules.md)の7）。

### 4. アクセス指定子のエラー

見出しの番号はほかのページから参照されているので、そのままにしています（6はありません）。クラス・永続化・モジュールのエラーは、1の表の3680や3662などにあります。

| 番号 | 意味 | 直し方 |
|---|---|---|
| 3594 | `protected` / `private`をクラスの外で使った（型エイリアスの`<protected>`も同じです）。structのフィールドに`<internal>`を付けた | module直下は`<public>`か`<internal>`にします。structのフィールドには指定せず、structの型自体を`<internal>`にします |

### 5. 警告（2000番台）

| 番号 | 意味 | 対処 |
|---|---|---|
| 2000 | 到達しないコード（syncの中の処理で、returnより後ろに書いた式で出ます） | `return` / `break` / `Sleep(Inf)`の後ろを消します |
| **2011** | `set X = 失敗する可能性がある式`は、式が失敗したときの動きが将来変わります。2011の警告が出るのは言語バージョン0で、v44.10の型チェッカーのデフォルト（言語バージョン1）では、3502の「Failure in the right operand of 'set ... = ...' is not yet implemented」のエラーになります | 先にローカルで受けてから`set`します |
| **2304** | 実験的（experimental）機能を使っています。リリースノート（v44.00）では、使うとプロジェクトを公開できないとされています | 本番のコードではdigestで`@experimental`を確かめて、付いていないAPIで代わりになるものを使います（[Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)の8） |

```verse
# 2011 を避ける: 失敗する可能性がある式を set の外で受ける
if (Value := Scores[Index]):
    set Score = Value
```

2011は、このように失敗する可能性がある式を`set`の外で受ければ避けられます。

2304については注意があります。v43.00ではtimer / `health_adjustment_modifier_stack` / camera_lens（どれも`@experimental`）を使っても、BuildAllで2304は出ませんでした。警告が0件でも、experimentalを使っていることがあります。

### 7. 公式ドキュメント（Book of Verse）に載っているエラー番号

| 番号 / 症状 | 原因 | 直し方 | 詳細 |
|---|---|---|---|
| **3502** | モジュールスコープの単純な型の`var`、関数の中でのenum定義、クラスの中でのクラス定義（1の3502と同じ「未実装」の総称です） | weak_mapにするか、モジュールスコープへ移します | [weak_mapのキー選び](WeakMapScopes.md), [制御構文の落とし穴](ControlFlowPitfalls.md), [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md) |
| **3506** | `not`の中で定義した変数を外で使った、入れ子モジュールのusingを親より先に書いた、`awaitable`として受けた値にSignalした | 変数の定義はカンマで並べます。usingは親を先に書きます | [制御構文の落とし穴](ControlFlowPitfalls.md), [アクセス指定子](AccessSpecifiers.md), [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3509** | エフェクトの多い関数を、少ない関数型に代入した。where句の制約がクラス側より緩い。自作の型に`+`だけ定義して`set X += Y`と書いた。演算子をクラスのメソッドや拡張メソッドとして定義して`A + B`と書いた。別モジュールの`<internal>`な演算子を使った | 型の制約とエフェクトを合わせます。演算子は`set X = X + Y`と書き、モジュール直下の`<public>`関数として定義します | [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md), [クラス・型の設計](ClassAndTypeDesign.md) |
| **3511** | `<decides>`関数を`()`で呼んだ、`<decides>`関数を直接spawnした | 失敗コンテキストで`[]`を使うか、suspendsの関数で包みます | [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md), [並行処理の規則](ConcurrencyRules.md) |
| **3514**（演算子名） | 定義できない演算子名（比較・複合代入・`and` / `or` / `not`・前置`+`・独自の記号）を定義した | 名前付きの関数にします | [オーバーロードの規則](OverloadRules.md) |
| **3637** | 予約された演算子名を名前で呼んだ（例: `operator'<'(1, 2)`） | 演算子の記法で書きます | [オーバーロードの規則](OverloadRules.md) |
| **3582**（演算子） | フィールドの初期化式で自作の演算子を使った（関数呼び出し扱いです） | `block:`で入れます | [クラスの初期化](ClassInitialization.md)の2 |
| **3512** | 失敗コンテキストでsuspends関数を呼んだ、`class<decides>` / `class<suspends>`、deferの中のSleep、caseに書いていない値がある、`live`の条件での`set` | 受けてから判定します。ほかは`<constructor>` / spawn / `_`か`<decides>`で直します | [並行処理の規則](ConcurrencyRules.md), [クラスの初期化](ClassInitialization.md), [deferによる後片付けの一元化](DeferCleanup.md), [制御構文の落とし穴](ControlFlowPitfalls.md) |
| **3532** | シャドーイング（定義の衝突）。usingで入った名前と同じ名前の定義も3532で、その名前を修飾なしで参照すると3588になります（両方出ることがあります）。組み込みと同じ型の演算子（`operator'+'(A:int, B:int)`）を定義した場合も出ます | 名前を変えるか修飾します。組み込み型の演算子は定義し直せません | [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md) |
| **3547** | モジュールのデータ定義で型を省略した | `Limit:int = 100`のように型を書きます | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3560** | モジュールスコープに式を書いた | 定義だけにします | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3565** | パラメトリッククラスに`<converges>`を付けた | 付けないようにします | [クラスの初期化](ClassInitialization.md) |
| **3587** | モジュールパスの大文字小文字が違う | 正しい綴りにします | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| **3606** | 式の中でenumを定義した | モジュールかクラスの直下で定義します | [制御構文の落とし穴](ControlFlowPitfalls.md) |
| **3616** | caseの重複、`_`より後ろのcase | 消すか、`@ignore_unreachable`を付けます | [制御構文の落とし穴](ControlFlowPitfalls.md) |
| **3669** | 関数の中でusingを式として書いた | トップレベルへ移します（ローカル値のusingは書けます） | [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md) |
| "No overload of operator'?'" | raceの結果の型が`comparable`に広がった | 戻り値の型を`?t`と書きます | [並行処理の規則](ConcurrencyRules.md) |
| "is not a macro"（3545） | 引数で受けた型に`T{}`を書いた。型チェッカーでは出ず、エディタのビルドで出ます | 型をクラスのフィールドに持ちます | [クラス・型の設計](ClassAndTypeDesign.md) |
| 「`true`型を期待したが互換性のない`true`型」 | `void`の引数に型名の`void`を渡した | 値の`false`を渡します | [比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md) |
| 「override対象が見つからない」と「名前の衝突」 | overrideでエフェクトや戻り値を広げた | 親と同じシグネチャにします | [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md) |
| 3512などのno_rollbackエラー（block内） | classのblockから指定子なしの関数を呼んだ | 呼ぶ関数を`<transacts>`にします | [クラスの初期化](ClassInitialization.md) |

### 8. 外部の型チェッカー（standalone）では通り、UEFNのBuildAllでだけエラーになる書き方

外部チェッカーでOKが出ても、本物の判定はUEFNのBuildAllです。チェッカーのOKは、通る目安くらいに考えてください。次の書き方は、BuildAllでエラーになったことがあるものです。

- (a) `<suspends>`関数を`if (…)`の条件や`option{}`の中で呼ぶ。先に呼んで変数に受けてから、ifやoptionに使います。
- (b) 自作のSystemを使うファイルで、`using { <Module> }`が抜けている。
- (c) 関数を引数で受け取って`Subscribe`に渡す共通関数（3502）。呼び出し側に直接書きます。まだどこからも使われていない共通の汎用クラス（関数を値に持つ表のクラスなど）も、使い始めたときに初めて3502が出ることがあるので、最小のビルドで確かめてから使いましょう。
- (d) 未定義の定数。
- (e) UMGに色やマテリアル型のVerseフィールドを足すと、ウィジェットを作る箇所に初期値が無くて3600になる。構築する箇所で初期化してください。
- (f) `event(tuple(int))`に`Signal`すると、3509か構文エラーになる（[自前eventの待ち方](CustomEventsAndAwaitLoops.md)）。
- (g) `(super:)`を別の関数から呼ぶと3612になる（[継承・override・super・シャドーイングの規則](InheritanceAndOverride.md)）。

ビルドは最初に見つかったエラーのまとまりで止まるので、同じ書き方の箇所は先に直しておきましょう。MCPにつながらないときは、エディタログの`VerseBuild: Error`の行からエラーをすべて確認できます。

v44.00の`UI`モジュールとの3588と、vector2の3518も、digestを読むだけの外部チェッカーでは見つかりません。バージョンを上げた場合は、必ずBuildAllで全ファイルをビルドしてください。

### ビルドは通るが動かない（エラーにならない）もの

エラーが出ないのに思った通りに動かないときは、次も疑ってみてください。

- 失敗コンテキストでの副作用はロールバックされます（[失敗コンテキストでのロールバック](FailableRollback.md)）。
- `Sleep(Inf)`の後の文には到達しません。ログは待つ前に出します（警告2000が出る場合があります）。
- 退出したplayerをキーにweak_mapに触ると、ランタイムエラーになります（[セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)）。
- 型の違う値同士の`=`（intとfloat、optionと中身、別のenum型）は常に失敗します（[比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)）。
- 待っている側がいないeventのSignalは、ためておかれずに消えます。1回のSignalで、それまでにAwaitしたタスクがすべて再開します（[eventとtaskの意味](EventAndTaskSemantics.md)）。
- `<localizes>`の`{Name}`がパラメータ名と違うと、置き換わらずにそのまま表示されます（[`<localizes>`メッセージの作り方と制約](LocalizedMessages.md)）。
- 失敗してロールバックされる失敗コンテキストの中のdeferは、実行されません（[deferによる後片付けの一元化](DeferCleanup.md)）。
- `Err()`は回復できない実行時エラーで、呼び出し元の処理も止まります（[成否と理由の返し方](OutcomeTypes.md)）。
- `Round`は偶数丸めで、stringの`Length`はバイト数です（[比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)）。
- UIのイベント名が大文字小文字だけ違う別ウィジェットがあると、片方のVerseイベントが届かなくなることがあります（[Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)）。
- イベントを`Await`する側は、中断・離脱・強制移動のような閉じる以外の終わり方があると、ずっと待ったままになります（[eventとtaskの意味](EventAndTaskSemantics.md)）。

### エラーになりやすい所を、通る形で書く例

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

score_board_component<public> := class<final_super>(component):
    @editable
    Points<public>:[]int = array{3, 5, 8}

    var Total<private>:int = 0
    var Lookup<private>:[string]int = map{}

    # 3582: 関数の呼び出しが要る初期値は、block で入れる
    block:
        set Lookup = MakeLookup()

    MakeLookup<private>()<transacts>:[string]int =
        map{"first" => 0}

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        # 3512: suspends を先に呼んで受けてから、if で判定する
        Ready := AwaitReady()
        if (Ready?):
            AddAt(0)

    AwaitReady<private>()<suspends>:logic =
        Sleep(0.5)
        true

    AddAt<private>(Index:int):void =
        # 2011: 失敗する可能性がある式は set の外で受ける
        if (Value := Points[Index]):
            set Total = Total + Value
        # 3511: decides の関数は角かっこで呼ぶ
        if (IsHighScore[]):
            Print("high score")

    IsHighScore<private>()<decides><transacts>:void =
        Total >= 5
```
（型チェック済み・v44.10）

表の中でも出やすい3582・3512・2011・3511を、直したあとの形で1つのcomponentにまとめました。自分のコードで番号が出たら、同じ位置の書き方を見比べてみてください。

## やってしまいがちな直し方

エラー番号を見ずに、型や指定子を手当たり次第に変えるのは避けましょう。3512は呼び出し位置、3532 / 3588 / 3593はプロジェクト内での名前の付け方や公開範囲の問題であることが多いです。3502も「型が違う」と読んで型をいじりがちですが、置き場所の問題であることが多いです。

また、警告2011と2304は放置しないでください。2011は言語バージョン1ではエラー（3502）になり、2304の実験的機能を使ったプロジェクトは公開できません。

## 関連
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
- [並行処理の規則](ConcurrencyRules.md)
- [アクセス指定子](AccessSpecifiers.md)
- [UEFNバージョン更新時のVerse API移行](VersionMigration.md)
- [05_Tooling_AIWorkflow/ErrorLogIndex](../05_Tooling_AIWorkflow/ErrorLogIndex.md)
