# コンパイルエラー番号と回避策（早見表）

> 要約: UEFN の Verse ビルドで出るエラー・警告番号と、その意味・典型原因・直し方の一覧。エラー番号（3502、3506、3512、3532、3588、3593 など）で検索して使う。詳細は各トピックのページへ。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（v43.00〜v44.00）

## 問題 / 背景
- この表に載せるのは、ビルドまたは公式ドキュメントで意味を確かめた番号が中心。個別に `片側だけ確認` / `未検証` と書いたものは、外部の型チェッカーだけが根拠（または推測）。載っていない番号は、エラーメッセージの文で検索する。
- エラー文だけでは原因が分かりにくいものが多い。特に名前衝突（3532 / 3588）と internal module（3593）はプロジェクト構成に起因し、コードを見ても分からない。

## 解決策

### 0. 表示の形と構文エラー

- 表示は `ファイル(行,列,行,列): Verse compile error V3510: <メッセージ>` の形で、番号の前に `V` が付く。
- **構文エラーが残っていると、ほかのエラーは出ない**ので、まず構文エラー（3100 など）から直す。確認済み（v43.00）: 最初のビルドで構文エラー 1 件だけが出て、それを直して再ビルドすると他のエラーが出てきた。1 回目の結果で「エラーは 1 件だけ」と結論しない。

### 1. よく遭遇するもの
| 番号 | 典型原因 | 直し方 | 詳細 |
|---|---|---|---|
| 3005（モジュール名が不正） | Verse のフォルダ名を数字で始めた（`invalid module name '01_…'`。確認済み（v43.00）） | フォルダ名を英字で始める（`Z01_…`） | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3502**（未実装の言語機能） | 「文法上はありえるが、まだサポートされていない書き方」の総称。原因は1つではない: (a) module スコープの `weak_map(player, X)` の X が persistable でない (b) module スコープに単純な型の `var` (c) 関数の中で enum を定義 (d) クラスの中・関数の中でクラスを定義 (e) persistent var の数の上限超過: `Only 6 persistent 'var's allowed`（プロジェクト全体で6個）、クラス以外の値の persistent weak_map が4個以上（ビルドで確認（v43.00））(f) フィールドの初期値で、後ろに宣言したフィールドを参照した（`The referenced field … must be declared before`。`XxxEvent:listenable(t) = MakeProxyListenable(XxxEventInternal)` を Internal より前に書いたとき。外部の型チェッカーで確認） | **置き場所（module / class / 関数内）を変える**のが基本。(a) は `weak_map(session, [player]X)`、(e) は保存データを persistable クラスにまとめる。(f) は参照される側を先に宣言する | [WeakMapScopes](WeakMapScopes.md), [ControlFlowPitfalls](ControlFlowPitfalls.md), [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3506** | (0) v44.00 で削除された API（`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`、`fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`、`weighted_loot_pool.Options` など。Unknown identifier / Unknown member になる。ビルドで確認（v44.00）→ [VersionMigration](VersionMigration.md)）(a) `@available` 付きの新しい API を、それより前のバージョンでアップロードされたプロジェクトで使った（→ 下の注）(b) `player.IsValid`（存在しない。`IsActive[]` を使う）(c) `if (X := ...)` で束縛した X を成功分岐の外で使った (d) `generator(...)` に `Length` を書いた（generator には無い）(e) WBP の Verse フィールドが、プロジェクトを開き直したあと生成クラスから消えた（`Unknown member ... in <WBP>_entity`。確認済み（v43.00）） | (a) 最新の UEFN でアップロードし直す (b) `Player.IsActive[]` (c) 成功分岐の中で使う (d) for の中で数える (e) エディタ上の操作では戻らなかった。文言は WBP に焼き込む（→ [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)） | [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md), [SaveDataPatterns](SaveDataPatterns.md), [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md) |
| **3509** | 汎用関数の型引数に「タグ型」と「具象デバイス型」の2つを取り、推論結果が合わない型になった | 具象型へのキャストは呼び出し側で行う | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3512** | no_rollback / suspends の関数を if 条件・`<transacts>`・`option{}` 内で呼んだ。引数付き `<localizes>` を `<transacts>` 内で呼んだ。rational の引数に `0/1` のような割り算（失敗しうる除算）を書いた。int どうしの `/` を失敗コンテキストの外で書いた（int の割り算は失敗しうる式）。module 直下の定数に `array{ some_struct{...} }` を書いた（ビルドで確認（v43.00）） | 結果をローカルに受けてから判定。生成を失敗コンテキストの外へ。rational 引数には整数 `0` をそのまま渡す。int の割り算は `if (Q := A / B)` などの中で行う。構造体の配列は関数の中で組み立てて返し、その関数は for の節や失敗コンテキストの外で呼ぶ | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |
| **3532**（**定義**の衝突） | 自分が新しく定義した名前（列挙子 `Round` 等）が、スコープ内の別の定義（標準関数 `Round()`）とぶつかる。`Log` という名前の変数・クラス・フィールドも `/Verse.org/Verse` の `Log` 関数とぶつかる（3588 と一緒に出る。ビルドで確認（v43.00）） | 定義側を改名（`RoundNumber`） | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3588**（**参照**の曖昧さ） | 名前を使った場所で候補が複数ある。フィールド名・ローカル名がアセットモジュール名（`Animations`, `Character`, `UI`）やクラスのフィールドと同名。別の親フォルダの下に同じ名前の System フォルダ（例 テスト用の `_Test/FooSystem/`）があり、`using { FooSystem }` の候補が 2 つになる（片側だけ確認（外部の型チェッカーでのみ確認））。**自分の `UI` モジュール（フォルダ）を参照するファイルで `using { /Verse.org/SceneGraph }` もしている**と、v44.00 で SceneGraph に入った `UI` モジュールとぶつかる（`using { UI.Sub }` でも `UI.Sub.X` でも。ビルドで確認（v44.00）。v43.12 まではぶつからなかった） | 使う側で完全修飾 `(/Fortnite.com/Input:)Character.X`、または改名。テスト用フォルダは `FooSystemTest` のように別名にする。`UI` の衝突は親モジュールから書く（`using { Parent.UI.Sub }`）か、プロジェクト自身のモジュールからの相対パスで書く（アカウント名を含むパスは書かない）。この衝突は standalone の型チェッカーでは出ない（空のモジュールはダイジェストに載らない） | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3593** | (a) v42 まで: 別フォルダのアセット（UMG, VFX, Geometry, Texture）を Verse から参照（internal module。片側だけ確認。v43 以降で出るかは v44.00 時点で未検証）(b) `<epic_internal>` の API を呼んだ。例: spawn した task の `task.Cancel`（ビルドで確認（v43.00））。`<epic_internal>` の attribute クラスを `@export_metadata` のように書いても同じで、メッセージは「Invalid access of epic_internal class」（ビルドで確認（v43.00））(c) `class<internal>` のフィールドを `<private>` にした（「Data member … less accessible than the constructor」。片側だけ確認（外部の型チェッカーでのみ確認））(d) `<public>` の関数の引数・戻り値にアセットの生成クラス（MI・メッシュ）を使った（生成クラスはプロジェクトに `<scoped>` なので public にできない。片側だけ確認（外部の型チェッカーでのみ確認）。`<internal>` にしたものはビルドが通った） | (a) アセットを動かさず、公開用 module ファイルで `Folder<public> := module:` を宣言（→ [DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)）(b) 使えない。task の停止は停止 event と race させる (c) フィールドの可視性をコンストラクター以上にする（`var<internal> X<public>` など） (d) その関数を `<internal>` にする。public の型の private フィールドに持つのは問題ない | [NameResolutionAndModules](NameResolutionAndModules.md), [EventAndTaskSemantics](EventAndTaskSemantics.md), [AccessSpecifiers](AccessSpecifiers.md) |
| **3680**（component の継承） | component の派生の基底に `<final_super>` が無い。component を直接継承するクラスには `<final_super>` が要る（ビルドで確認（v43.00）） | 基底を `class<final_super>(component)` にする。その派生には付けても付けなくてもよい | [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| **3582** | フィールドの初期値（既定値）で関数を呼んだ（"divergent calls cannot define data-members"）。`<computes>` の関数でも同じ（公式ドキュメント）。例外: 標準の `MakeProxyListenable` は初期値に書ける（他の標準関数は未検証。→ ClassInitialization の 2） | `block:` か `<constructor>` で入れる | [ClassInitialization](ClassInitialization.md) |
| **3600** | アーキタイプ `X{}` で、既定値の無いフィールドを渡していない（WBP の Verse フィールドに既定値が無い場合など） | フィールドに既定値を書くか、生成時に渡す | [ClassInitialization](ClassInitialization.md) |
| **3604** | 属性自体は正しいが、その場所では使えない。例: `@editable` に `castable_subtype(...)` | `concrete_subtype(...)` にする | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3662** | `<persistable>` クラスに `entity` / `concrete_subtype(entity)` 等の非 persistable 型を入れた | 文字列 ID などで保存し、復元時に対応表から引く | [SaveDataPatterns](SaveDataPatterns.md) |
| Linker task graph cycle（リンク段階のエラー。番号なし） | persistable の既定値に同じモジュールの定数を書いた | 既定値をリテラルにする | [SaveDataPatterns](SaveDataPatterns.md) |
| 同名 .verse でコンパイルエラー | フォルダが違っても basename が同じ .verse がある | プロジェクト全体で一意にする（大文字小文字無視で照合） | [NameResolutionAndModules](NameResolutionAndModules.md) |
| 同名関数の二重定義 | 別ファイルに同じシグネチャの関数（例 `ToMessage`） | 共通モジュールに1つ、または `<internal>` で隠す | [NameResolutionAndModules](NameResolutionAndModules.md) |
| `<suspends><decides>` 不可（3656） | 待機してから成否を返そうとした。`Await` を if 条件に書くのは 3512 | `logic` / `?T` / `result` を返す。Await の結果をローカルに受けてから判定 | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |
| `do:` 内の失敗式 | `do:` に失敗しうる式を書いた | for のジェネレータ節や if へ移す | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) |

- 3532 と 3588 の見分け方: 3532 は **定義する側**（新しく書いた名前がぶつかる）、3588 は **使う側**（参照が1つに決まらない）を見る。直し方はどちらも改名か完全修飾。
- 最初の構文エラー（3100）が出ると、ほかのエラーが隠れることがある（1 回目のビルドで 3100 が1件だけ表示された。確認済み（v43.00））。構文エラーを直して再ビルドすると残りが出るので、**ファイルを分けて再ビルドし**、1回のビルド結果で全部のエラーを拾えたと思わない。
- 3506 (a) の注: v43.00 の digest では `event(t)` が `listenable(t)` を継承し、`Subscribe(...)<transacts>:cancelable` を持つ（`@available{MinUploadedAtFNVersion := 4300}`）。v43 以降にアップロードした島では 3506 にならない。`event(int)` / `event()` の Subscribe と、`listenable(int)` への代入がビルドを通ることはビルドで確認（v43.00）。v42 までは、自前の `event(t)` に `Subscribe` を書くと 3506（Unknown member）だった。
- v42 の Progression API（`progress_quest_objective`、`JoinQuest`）を使うコードは、v43.00 で 3506 / 3600 / 3509 のコンパイルエラーになる（ビルドで確認（v43.00）→ [VersionMigration](VersionMigration.md)）。
- v44.00 で、UI と SpatialMath を両方 using すると vector2 の演算が 3518 になる点は下の 2 を参照（v43.12 まではならなかった）。

### 2. 型・呼び出しのエラー
ビルドまたは公式ドキュメントで確かめた番号だけを載せる。

| 番号 | 意味 | 典型的な原因と直し方 |
|---|---|---|
| 3511 | 失敗の括弧の使い方が違う | `<decides>` 関数は `F[]`、通常関数は `F()`（公式ドキュメント） |
| 3514 | 予約語 `first` を定義名に使った。`first (C : Candidates): C` の1行形は関数の定義として読まれ、3502 / 3547 / 3598 も一緒に出る（`option{}` の中、`if` の束縛、フィルター付きでも同じ。ビルドで確認（v43.00）） | `first` は予約語なので、v44.00 時点では自分の関数・変数の名前に使わない。この名前の式を書くときはブロック形（次の行に `C`）にする |
| 3518 | オーバーロードが曖昧 | 引数の型を明示（`0.0` と `0`）、`X.(base:)F()` と修飾。v44.00 では、1 つのファイルで `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を両方 using すると、vector2 / vector2i の `Distance` `Lerp` `DotProduct` `ToString` などと `+` `-` `*` `/` 単項 `-` が 3518 になる（ビルドで確認（v44.00））。片方の using を外す（UI だけで vector2 は使える）か `(/UnrealEngine.com/Temporary/UI:)Distance(A, B)` と修飾する → [SpatialMathTypes](SpatialMathTypes.md) の 8 |

### 3. 制御フロー・並行処理のエラー
| 番号 | 意味 | 直し方 |
|---|---|---|
| 3534 | return の中に return を入れ子にした。**関数の最後の式が `race` で、その枝に `return` を書いた**ときにも出る（ビルドで確認（v43.00）） | race の値をいったん変数で受けてから返す。枝に return を書かない |
| 3556 | `branch` の中で `return` / `break`（`return and break are disallowed in branch`。ビルドで確認（v43.00）） | フラグや結果値で外へ伝える |
| 3581 | `break` は `loop` の中でしか使えない（`break is not in a breakable context`）。**loop の中の race の枝に書いた break も 3581**（並行式の枝は loop の外扱い。ビルドで確認（v43.00）） | for の途中脱出は失敗やフラグで代用。並行式の結果を受けてから外で break |
| 3538（公式ドキュメント） | sync の中断し得る枝が1つ、`<decides>` 関数を直接 spawn | 順に書く / suspends で包む |
| 3552（公式ドキュメント） | loop / for の本体に rush / branch を直接書いた | suspends 関数に切り出す |

race / rush / sync の枝に直接書いた `return` は、v43.00 のビルドでは通る（→ [ConcurrencyRules](ConcurrencyRules.md) の 7）。

### 4. アクセス指定子のエラー
節番号は他ページからの参照を保つため詰めていない（節 6 は欠番）。クラス・永続化・モジュールのエラーは節 1 の 3680 / 3662 などにある。

| 番号 | 意味 | 直し方 |
|---|---|---|
| 3594（片側だけ確認） | `protected` / `private` をクラスの外で使った（型エイリアスに `<protected>` も）。struct のフィールドに `<internal>` を付けた（外部の型チェッカーでのみ確認。UEFN のビルドでは未確認） | module 直下は `<public>` か `<internal>`。struct のフィールドは指定しない（struct の型自体を `<internal>` にする） |

### 5. 警告（2000 番台）
| 番号 | 意味 | 対処 |
|---|---|---|
| 2000 | 到達しないコード（sync の枝の return の後ろの式で確認。ビルドで確認（v43.00）） | `return` / `break` / `Sleep(Inf)` の後ろを消す |
| **2011** | `set X = 失敗しうる式` の失敗の意味が将来変わる（`set` の中の失敗し得る式は言語バージョン 1 で非推奨。公式ドキュメント。番号 2011 との対応は未検証） | 失敗しうる式を先にローカルで受けてから `set` |
| **2304** | 実験的（experimental）機能を使っている。リリースノート（v44.00）では、使うとプロジェクトを公開できないとされる。ただし v43.00 では `timer` / `health_adjustment_modifier_stack` / `camera_lens`（いずれも `@experimental`）を使っても BuildAll で 2304 は出なかった（確認済み（v43.00））。警告 0 件でも experimental を使っていることがある | 本番コードでは digest で `@experimental` を確かめ、非 experimental の代替を使う（→ [ApiBehaviorGotchas](ApiBehaviorGotchas.md) の 8） |

```verse
# 断片
# 2011 を避ける: 失敗しうる式を set の外で受ける
if (Value := Scores[Index]):
    set Score = Value
```

### 7. 公式ドキュメント（Book of Verse）に載っているエラー番号
| 番号 / 症状 | 原因 | 直し方 | 詳細 |
|---|---|---|---|
| **3502** | モジュールスコープに単純な型の `var`、関数の中で enum を定義、クラスの中でクラスを定義（1 の 3502 と同じ「未実装」の総称） | weak_map にする / モジュールスコープへ移す | [WeakMapScopes](WeakMapScopes.md), [ControlFlowPitfalls](ControlFlowPitfalls.md), [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3506** | `not` の中で束縛した名前を使った、`<public>` の付け忘れ（internal は「見つからない」になる）、入れ子モジュールの using を親より先に書いた、`awaitable` として受けた値に Signal | 束縛をカンマで並べる / `<public>` / using の順序 | [ControlFlowPitfalls](ControlFlowPitfalls.md), [AccessSpecifiers](AccessSpecifiers.md), [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3509** | エフェクトの多い関数を少ない関数型に代入、where 句の制約がクラス側より緩い | 型の制約・エフェクトを合わせる | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md), [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| **3511** | `<decides>` 関数を `()` で呼んだ、`<decides>` 関数を直接 spawn | 失敗コンテキストで `[]` / suspends で包む | [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md), [ConcurrencyRules](ConcurrencyRules.md) |
| **3512** | 失敗コンテキストで suspends 関数、`class<decides>` / `class<suspends>`、defer の中で Sleep、case の網羅不足、live のガードに `set` | 受けてから判定 / `<constructor>` / spawn / `_` か `<decides>` | [ConcurrencyRules](ConcurrencyRules.md), [ClassInitialization](ClassInitialization.md), [DeferCleanup](DeferCleanup.md), [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3532** | シャドーイング（「定義の衝突」）。using で入った名前と同名の定義も 3532 になり、その名前を修飾なしで参照すると 3588 になる（両方が一緒に出ることがある） | 改名 / 修飾 | [InheritanceAndOverride](InheritanceAndOverride.md) |
| **3547** | モジュールのデータ定義で型を省略 | `Limit:int = 100` | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3560** | モジュールスコープに式 | 定義だけにする | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3565** | パラメトリッククラスに `<converges>` | 付けない | [ClassInitialization](ClassInitialization.md) |
| **3587** | モジュールパスの大文字小文字の間違い | 正しい綴りにする | [NameResolutionAndModules](NameResolutionAndModules.md) |
| **3606** | 式の中で enum を定義 | モジュール / クラスレベルで定義 | [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3616** | 重複した case、`_` より後ろの case | 消すか `@ignore_unreachable` | [ControlFlowPitfalls](ControlFlowPitfalls.md) |
| **3669** | 関数の中で using を式として書いた | トップレベルへ（ローカル値の using は可） | [NameResolutionAndModules](NameResolutionAndModules.md) |
| "No overload of operator'?'" | race の結果型が `comparable` に広がった | 戻り値型を `?t` と明示 | [ConcurrencyRules](ConcurrencyRules.md) |
| "is not a macro" | 引数で受けた型に `T{}` | 型をクラスのフィールドに持つ | [ClassAndTypeDesign](ClassAndTypeDesign.md) |
| 「`true` 型を期待したが互換性のない `true` 型」 | `void` 引数に型名 `void` を渡した | 値 `false` を渡す | [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md) |
| 「override 対象が見つからない」＋「名前の衝突」 | override でエフェクトや戻り値を広げた | 親と同じシグネチャにする | [InheritanceAndOverride](InheritanceAndOverride.md) |
| 3512 などの no_rollback エラー（block 内） | class の block から指定子なしの関数を呼んだ | 呼ぶ関数を `<transacts>` に | [ClassInitialization](ClassInitialization.md) |

### 8. 外部の型チェッカー（standalone）では通り、UEFN の BuildAll でだけ落ちる定型（ビルドで確認（v43.00〜v43.12））
- 唯一の本物は UEFN の BuildAll。外部チェッカーの OK は通過の目安にとどめる。
- (a) `<suspends>` 関数を `if (…)` の条件や `option{}` の中で呼ぶ → 先に呼んで変数に受けてから if / option に使う。
- (b) `using { <Module> }` の抜け（自作の System を使うファイル）。
- (c) 関数を引数で受け取って `Subscribe` に渡す共通関数 → 3502。呼び出し側に直接書く。誰も使っていない共有の汎用部品（関数を取る表のクラスなど）も、使い始めたとき初めて 3502 が出ることがある。最小のビルドで確かめてから使う。
- (d) 未定義の定数。
- (e) UMG に Verse フィールド（色・マテリアル型など）を足すと、ウィジェットを作る箇所に初期値が無いため 3600。構築する箇所で初期化する。
- (f) `event(tuple(int))` に `Signal` する → 3509 か構文エラー（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。
- (g) `(super:)` を別の関数から呼ぶ → 3612（→ [InheritanceAndOverride](InheritanceAndOverride.md)）。
- (h) （この項だけ外部チェッカーの挙動の話で、ビルドの確認ではない。片側だけ確認）外部チェッカーはプロジェクトのパスに日本語などの非 ASCII が含まれると `.verse` を 1 つも読まずに OK を返す。OK は「読んだファイル数」と並べて見る。英数字のパスに写して流す。
- ビルドは最初のエラー群で止まるので、同じ形の箇所は先回りで直す。MCP に繋がらないときは、エディタログの `VerseBuild: Error` 行から診断を全件取れる。
- v44.00 の `UI` モジュールとの 3588、vector2 の 3518 も外部チェッカーでは検出できない（ダイジェストを読むだけのため）。バージョンを上げたら必ず BuildAll で全ファイルをビルドする。

### ビルドは通るが動かない（エラーにならない）もの
- 失敗コンテキストでの副作用の巻き戻し → [FailableRollback](FailableRollback.md)
- `Sleep(Inf)` の後の文は到達しない（ログは待機前に出す。警告 2000 が出る場合がある）
- 退出済み player をキーに weak_map を触る → ランタイムエラー → [SaveDataPatterns](SaveDataPatterns.md)
- （公式ドキュメント）型の違う値どうしの `=`（int と float、option と中身、別の enum 型）は常に失敗 → [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- 待ち手のいない event の Signal は消える（キューされない）。1回の Signal ではそれまでに Await した全員が起きる（digest の宣言、v43。確認済み（v43.00））→ [EventAndTaskSemantics](EventAndTaskSemantics.md)
- （公式ドキュメント）`<localizes>` の `{Name}` がパラメータ名と違うと置換されずにそのまま出る → [LocalizedMessages](LocalizedMessages.md)
- （公式ドキュメント）失敗して巻き戻る失敗コンテキストの中の defer は実行されない → [DeferCleanup](DeferCleanup.md)
- `Err()` は Verse ランタイムを止める（digest の宣言、v43）→ [OutcomeTypes](OutcomeTypes.md)
- （公式ドキュメント）`Round` は偶数丸め、string の `Length` はバイト数 → [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- UI イベント名が大文字小文字だけ違う別ウィジェットがあると、片方の Verse イベントが届かなくなる（名前は大文字小文字を区別せず、先に登録された綴りに揃う）→ [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- イベントを `Await` する側が、閉じる以外の終了経路（中断・離脱・強制移動）で永久に待ち続ける → [EventAndTaskSemantics](EventAndTaskSemantics.md)

## アンチパターン
- エラー番号を見ずに型や指定子を手当たり次第に変える。3512 は呼び出し位置、3532 / 3588 / 3593 はプロジェクトの名前空間の問題であることが多い。
- 3502 を「型が違う」と読んで型をいじり続ける（置き場所の問題であることが多い）。
- 警告 2011 / 2304 を放置する（将来エラーになる、または公開できない）。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [AccessSpecifiers](AccessSpecifiers.md)
- [VersionMigration](VersionMigration.md)
