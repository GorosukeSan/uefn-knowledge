# 名前衝突・モジュール公開・ファイル名の一意性

> 要約: Verse ではアセットフォルダが自動でモジュールになり、標準ライブラリの名前や自前の識別子と衝突する（3588/3532）。v42 まで、別フォルダのアセットは internal で見えず 3593 になった（v43 以降は未検証）。.verse のファイル名はプロジェクト全体で一意。新しいファイル・フィールド・フォルダを作るときに参照する。
> 対象: UEFN v44.00 ／ 確かさ: 項目ごとに印を付けた（9 は v44.00 のビルドで確認）

## 問題 / 背景
- `Character`, `UI`, `Animations` という名前のアセットフォルダがあると、同名のモジュールができ、標準の `Character.WeaponSecondary` 入力アクションや、フィールド名 `Animations` と衝突する（3588）。
- `Round`（標準 `Round(:float)`）、`Character`, `Start`, `Distance`, `Target` のような一般名は、標準関数・クラスのフィールド・引数名とぶつかりやすい（3532/3588）。
- `Log` という名前（変数・フィールド・クラス）は `/Verse.org/Verse` の `Log` 関数とぶつかり、3588 / 3532 になる（ビルドで確認（v43.00））。記録用のクラスは `probe_log`・`event_log` のように別の名前にする。
- `/Fortnite.com/Devices` を既存ファイルに using すると、既存の `Animation` などのメンバと衝突することがある。
- v42 まで: 別フォルダの UMG / VFX / Geometry / Texture を Verse から参照すると 3593（internal module）。片側だけ確認（原本の記録に版が無い）。v43.00 のリリースノートでは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされている（公式ドキュメント）。v43 以降で 3593 が出るかは v44.00 時点で未検証。3593 が出たら、アセットを動かさずに module 宣言で公開する（→ [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)）。アセットの移動や複製はしない。
- フォルダが違っても同じ basename の .verse があるとコンパイルエラー。
- v44.00 で `/Verse.org/SceneGraph` に `UI` モジュールが入り、自分の `UI` フォルダを使うファイルで SceneGraph も using していると 3588 になる（解決策の 9）。

## 解決策

### 1. 衝突しやすい名前を避け、具体的な名前にする
`Animations` → `PlayerAnimations`、`Categories` → `MenuCategories`、`Target` → `TargetRarity`、`Round` → `RoundNumber`。引数名・ローカル名がクラスのフィールド名と同じにならないようにする。

### 2. 標準のシンボルは完全修飾で書く
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Fortnite.com/Input }

input_bindings<public> := module:
    # 自分のプロジェクトに Character / UI フォルダ（= 同名のモジュール）があっても、修飾すれば 1 つに決まる
    SecondaryAction<public>:input_action(logic) = (/Fortnite.com/Input:)Character.WeaponSecondary
    BackAction<public>:input_action(logic) = (/Verse.org/Input:)UI.Back
```
（型チェック済み・v44.00）
- 使う側は `input_bindings.SecondaryAction` のように、このモジュールの名前から読む。`input_action` の型は `/Verse.org/Assets` にあるので、その using も要る。

### 3. 衝突する using は避ける
大きな標準モジュール（`/Fortnite.com/Devices` 等）を既存ファイルに追加 using して衝突したら、そのデバイスを扱うコードを別ファイル/別 component に分けるか、自前のラッパーモジュール経由にする。

### 4. アセットフォルダは公開用 module ファイルで `<public>` 宣言する
```verse
# 断片
# アセット公開用の .verse ファイル（例）
UI<public> := module:
    Loading<public> := module:
```
- フォルダを増やすたびに追記が必要。
- 自分で管理していないフォルダのアセットは移動・複製せず、公開宣言だけ追加する。
- アセット反映（`EnableVerseAssetReflection`）と組み合わせて `using { UI.Loading }` で参照する。

### 5. 1システム = 1モジュール、アクセス指定子の使い分け
- 全システムを `XxxSystem<public> := module {}` として宣言し、他システムは `using { XxxSystem }` で再利用。
- システム内のヘルパー拡張メソッドは `<internal>`（同名の拡張メソッドを複数システムで定義しても衝突しない）、派生に実装させるフックは `<protected>`、状態は `<private>`、エディター公開は `<public>` + `@editable`。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1 システム = 1 モジュール。他のシステムは using { ScoreSystem } で使う
ScoreSystem<public> := module:
    # システムの中だけで使う拡張メソッドは <internal>（別のシステムに同じ名前があってもぶつからない）
    (Value:int).ClampScore<internal>():int =
        if (Value < 0) then 0 else Value

    score_component<public> := class<final_super>(component):
        # エディターで設定する値は <public> + @editable。クラスの先頭に置く
        @editable
        StartScore<public>:int = 0

        # 状態は <private>
        var Score<private>:int = 0

        OnBeginSimulation<override>():void =
            (super:)OnBeginSimulation()
            set Score = StartScore.ClampScore()

        # 他のシステムから呼ぶ入口は <public>
        AddScore<public>(Amount:int):void =
            set Score = (Score + Amount).ClampScore()
            OnScoreChanged(Score)

        # 派生に実装させるフックは <protected>
        OnScoreChanged<protected>(NewScore:int):void = {}

    bonus_score_component<public> := class<final_super>(score_component):
        OnScoreChanged<override>(NewScore:int):void = Print("{NewScore}")
```
（型チェック済み・v44.00）

### 6. .verse ファイル名はプロジェクト全体で一意
新規作成前に Content 全体を大文字小文字無視で検索する。リネーム時は Verse と文書中の旧名参照を全検索する。

### 7. モジュールと using の規則
- **Verse のフォルダ名（= モジュール名）を数字で始めると 3005**（`invalid module name '01_…'`。確認済み（v43.00））。番号で並べたいときは `Z01_…` のように英字で始める。
- **.verse を置いたフォルダと、同じ名前のアセット用フォルダを混ぜない**（ビルドで確認（v43.00））。あるフォルダに .verse を置くとそのフォルダ名が internal の Verse モジュールになり、同じフォルダの下のアセット（例: `<フォルダ>/Prefabs` の prefab）から生成される型と衝突してビルドが壊れた。コード用フォルダとアセット用フォルダは名前を分ける（例 `<機能>Code` と `<機能>`）。名前を分けて移したら通った。どうしても同じ名前にするならモジュールを `<public>` で公開する、という手もある（未検証）。
- **別の親フォルダの下に、トップレベルの System と同じ名前のフォルダを作らない**（例: `_Test/FooSystem/` を `FooSystem/` と並べる）。フォルダ名がそのままモジュール名になるので `FooSystem` という名前のモジュールが 2 つでき、`using { FooSystem }` が 3588（曖昧）になる。テスト用・サンプル用のフォルダは `_Test/FooSystemTest/` のように名前を変える（片側だけ確認（v43.00）。外部の型チェッカーで確認し、UEFN のビルドでは未確認）。
- **.verse を別フォルダへ移すと、その中の component のクラスパスが変わる**（`<旧フォルダ>-<クラス>` → `<新フォルダ>-<クラス>`）。配置済みの entity には旧いパスの component が残るので、移動後に付け直す。移動は配置を始める前に済ませる。
- （公式ドキュメント）フォルダ名がそのままモジュール名になり、同じフォルダの .verse 同士は import なしで参照できる。ただし `using { /Fortnite.com/Devices }` などはファイル単位で効くので、ファイルを分けたら各ファイルに書く。
- （公式ドキュメント）`using` を書けるのはファイルとモジュールのトップレベルだけ。class の本体の中は 3537、関数の中で式として書くと 3669。例外として、関数の中で `using{LocalObj}` とローカル変数・引数を指定すると、そのメンバーを修飾なしで書ける（そのブロックの中、書いた行より後だけ）。
- （公式ドキュメント）入れ子モジュールの import は親から順に（`using { Child }` を親より先に書くと 3506）。`using { Parent.Child }` と直接書いてもよい。パスは大文字小文字を区別する（間違えると 3587）。
- （公式ドキュメント）モジュールの本体には定義しか書けない（式は 3560）。データ定義は型の明示が必須（`Limit := 100` は 3547）。モジュールは値ではなく、変数・引数にできない（差し替えたいなら interface とインスタンスにする）。
- （公式ドキュメント）モジュール同士の循環 import は禁止。共通の型や interface を第3のモジュールに出して依存を一方向にする。
- （公式ドキュメント）`Alias := import(/Path)` でモジュールの別名を作れる（モジュールスコープのみ）。
- （公式ドキュメント）`(M:)F` の修飾は、すでにスコープにある F のどれかを指定するだけなので、using が無いと unknown identifier。`Top.M.F()` のようなドット区切りなら using は要らない。
- （公式ドキュメント）using した2つのモジュールに同じ名前があると、修飾なしの参照は 3588 / 3532。**標準ライブラリに後から追加された名前とも衝突し得る**（例: 自作の配列拡張 `Last` と標準の `Last`）。UEFN の更新で突然ビルドが壊れる典型的な原因。衝突したら `MyModule.(MyModule:)Last(X)` のように修飾する。
- ローカル変数・引数に `(local:)X` と書くと、外部モジュールに後から追加された名前との衝突を防げると考えられる（未検証。衝突の回避そのものは確かめていない）。`(local:)` 修飾子は v43 の digest 自体が引数名に使っているので存在する（→ [InheritanceAndOverride](InheritanceAndOverride.md) の 4）。ただし読みやすさのため、まずは名前を具体的にする（1）方法で避ける。
- 3532（AmbiguousDefinition）は**定義する側**の衝突、3588（AmbiguousIdentifier）は**使う側**の曖昧さ。
- アクセス指定子の規則 → [AccessSpecifiers](AccessSpecifiers.md)。

### 8. 衝突の実例（v43.00〜v43.10）
- 共有ライブラリの関数内のローカル変数 `Character` が、取り込み先プロジェクトの `Character` モジュールとぶつかってエラーになった（片側だけ確認（v43.00）。取り込み先のコードと合わせて外部の型チェッカーで検査したときに出た）。配る側のコードでは一般名詞のローカル名を避け、`FortCharacter` のように具体的にする。ライブラリ単体の検査では出ないので、取り込み先と合わせて検査する。
- enum の値名も標準関数と同じ名前を避ける（例: `Floor` は標準の `Floor()` と重なるので `InvisibleFloor` にした。未検証: 先に避けただけで、エラーになるかは確かめていない）。
- 派生クラスに新しく足したフィールド名が既存の名前とぶつかるエラーは、外部の型チェッカーでは出ず UEFN の BuildAll でだけ出た（ビルドで確認（v43.10）。[InheritanceAndOverride](InheritanceAndOverride.md) の 7、[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md) の 5）。
- 関数の引数名 `Sound` が、アセットのモジュール `/<Project>/Sound` と衝突して 3588 / 3532 になった（ビルドで確認（v43.00〜v43.10））。`CompleteSound` のように具体的な名前に改める。同様に、組み込みの `Join` は enum の値名・変数名に使えず、フィールドと同じ名前の関数（例: `BoostAt` というフィールドと関数）もぶつかる。
- 引数・変数・フィールド・関数の名前は、アセットのモジュール名（`Sound`・`Texture`・`Animations` など）と組み込み関数名の両方を避ける。衝突は呼び出し側のエラーとして出るので、原因が別ファイルの定義側にあることに気づきにくい。

### 9. 標準モジュールに後から入った `UI` との衝突（ビルドで確認（v44.00））
- v44.00 で `/Verse.org/SceneGraph` に `UI` という子モジュールが入った（v44.00 時点では中身は空）。自分のプロジェクトに `UI` フォルダ（= `UI` モジュール）があり、それを参照するファイルで `using { /Verse.org/SceneGraph }` もしていると、`UI` が 3588「Ambiguous identifier」になる。`using { UI.Sub }` でも、本文の `UI.Sub.X` でも同じ。
- 直し方: 親のモジュールから書く（`UI` を含むフォルダが `Parent` なら `using { Parent.UI.Sub }`）。プロジェクト自身のモジュールからの相対パスで書き、アカウント名を含むパスは書かない。
```verse
# 断片（Parent は自分のプロジェクトのモジュール）
using { /Verse.org/SceneGraph }
# using { UI.Sub }          # v44.00 では 3588
using { Parent.UI.Sub }     # 親モジュールから書けば 1 つに決まる
```
- 空のモジュールはダイジェストに載らないため、ダイジェストを読むだけの外部の型チェッカーでは検出できない。UEFN の BuildAll で確かめる。
- 同じことは、v44.00 で入った `/Fortnite.com/UI/Map` のような名前でも起こりうる（自分で `Map` を定義していて `/Fortnite.com/UI` を using するファイル。未検証）。`UI`・`Map` のような一般名のフォルダを使うなら、using は親から書く習慣にしておく。

### 10. v43 以降で再検証が要る点（未検証（v43 以降で変わった可能性））
- v43 でリフレクトされたアセットを持つモジュールがプロジェクト全体から見えるようになった。新たな名前衝突が出る可能性があり、逆に 4 の公開宣言が不要になる場合もある。衝突したら修飾子を付ける / using を見直す。
- v43 で Verse マテリアルの継承により、同名の拡張メソッドが衝突したり、修飾付きメンバーアクセスが unknown member になる場合がある。
- v43.00 で配列の `Last[]` / `Last[OffsetFromLast]` が `/Verse.org/Verse` に追加された（v43 の digest の宣言。`@available{MinUploadedAtFNVersion := 4300}`）。自作の `Last` 拡張メソッドがあるプロジェクトは衝突しないか確認する（7 の「標準ライブラリに後から追加された名前」の実例）。

## アンチパターン
- Verse のフォルダを `01_…` のように数字で始める（3005）。
- .verse とアセット（prefab など）を同じ名前のフォルダの下に混ぜる（生成型と衝突してビルドが壊れる）。
- テスト用フォルダの下に本体と同じ名前の System フォルダを作る（同名モジュールが 2 つできて `using` が曖昧になる）。
- component を配置したあとで .verse を別フォルダへ移す（クラスパスが変わり、配置済みの component が旧いまま残る）。
- `Character`, `UI`, `Round`, `Start` のような一般名をモジュール名・フィールド名・列挙子に使う。
- 3593 を避けるためにアセットを Verse のコード用フォルダへ複製・移動する（参照切れの原因）。
- 同じユーティリティ（`ToMessage` 等）を複数ファイルで `<public>` 定義する。

## 関連
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [AccessSpecifiers.md](AccessSpecifiers.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
