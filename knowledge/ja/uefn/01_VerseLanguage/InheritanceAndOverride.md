# 継承・override・super・シャドーイングの規則

> 要約: 親の実装を呼ぶのは `(super:)Method()`。`super{}` は新しい親インスタンスを作るので別物。override は同一シグネチャで、エフェクトを広げられず戻り値は狭める方向だけ。外側の名前を隠す宣言（シャドーイング）は全面禁止（3532）。クラス階層を作る・override を書くときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- `super{}.Describe()` と書くと、今のオブジェクトではなく新しく作った親のインスタンスで実行されるため、状態が見えない。さらに override として扱われなくなることがある。
- override でエフェクトや戻り値型を広げると「override 対象が見つからない」と「名前の衝突」が同時に出て、原因が分かりにくい。
- 修飾付きの `(c:)F` を `<override>` なしで書くと、override ではなく新しいメソッドが増える。

## 解決策

### 1. `(super:)` と `super{}` は別物（公式ドキュメント）
```verse
using { /Verse.org/Simulation }

base_unit<public> := class:
    Describe<public>()<transacts>:string = "unit"

archer<public> := class(base_unit):
    Describe<override>()<transacts>:string =
        "archer/" + (super:)Describe()   # 同じオブジェクトで親の実装を実行
        # super{}.Describe() は新しい親インスタンスを作って呼ぶ（別物）

# 呼ぶ側の class。部隊を表示する処理から ShowAll を呼ぶ
unit_roster<public> := class:
    Units<public>:[]base_unit = array{base_unit{}, archer{}}

    ShowAll<public>():void =
        for (Unit : Units):
            Print(Unit.Describe())   # 実際の型の override が呼ばれる
```
（型チェック済み・v44.00）
- `super{}` はインスタンス生成なので `<transacts>` が必要になる。親メソッドが `<reads>` 以下だと、override 側でエフェクトを広げられないので override と見なされなくなる。
- 親のメソッドから呼ばれるメソッドも仮想ディスパッチされる。`(super:)` 経由で呼んだ親の実装の中からでも、子の override が呼ばれる。

### 2. override の規則（公式ドキュメント）
- 単一継承のみ（interface は複数可）。
- `<override>` と同一のシグネチャが必要。戻り値型はサブタイプへの絞り込みだけ可。エフェクトは広げられない。
- 親と同じ名前のフィールドをサブクラスで宣言できない。
- 非 abstract クラスで本体のないメソッドを宣言すると 3591。
- クラスはモジュールスコープでしか定義できない（クラス内・関数内のクラスは 3502）。入れ子にしたければモジュールを使う。

### 3. 修飾付きの名前でメソッドを定義すると別メソッドになる（公式ドキュメント）
- 継承した `F` がある状態で `(sub:)F` を `<override>` なしで書くと、メソッドが2つになる。以後 `X.F(1)` は 3518（複数のオーバーロードが一致）になり、毎回 `X.(base:)F(1)` のように修飾が必要になる。
- 2つの interface が同じ名前のメンバーを持つときは、`(iface_a:)Run<override>` のように修飾して別々に実装する。
```verse
using { /Verse.org/Simulation }

runner<public> := interface:
    Run<public>():string

timer_owner<public> := interface:
    Run<public>():string

# 2 つの interface の同名メンバーを、修飾して別々に実装する
lap_timer<public> := class(runner, timer_owner):
    (runner:)Run<override>():string = "走る"
    (timer_owner:)Run<override>():string = "計る"

# 呼ぶ側も修飾して、どちらの Run かを選ぶ
lap_demo<public> := class:
    Show<public>(Timer:lap_timer):void =
        Print(Timer.(runner:)Run())
        Print(Timer.(timer_owner:)Run())
```
（型チェック済み・v44.00）

### 4. シャドーイングは全面禁止（公式ドキュメント）
- 外側のスコープと同じ名前の宣言は、ネストの深さ・定義の順序に関係なくエラー（3532）。対象: ローカル変数とフィールド、メソッドとモジュールレベルの関数、入れ子モジュールと外側の名前、if / for 内での再宣言。
- 既存の var への代入のつもりで `Count := 1` と書くミスに注意（正しくは `set Count = 1`）。
- `(local:)` 修飾子は存在する。v43 digest 自体が引数に `(local:)Red:float` や `(local:)Prompt:message` のように使っている（引数名が同じスコープの関数・フィールド名と重なる箇所）。識別子 `local` は言語バージョン 1 で非推奨になった（→ [VersionMigration](VersionMigration.md)）。
- 使いどころは、引数・ローカル変数の名前が外側の定義と同名になってしまう場合。ただし自作コードでは、まず名前を具体的にする（→ [NameResolutionAndModules](NameResolutionAndModules.md) の 1）方が読みやすい。自作コードでの `(local:)` のコンパイルは未検証（digest での使用例のみ）。
```verse
# 断片
SetRespawn((local:)Respawn:logic):void =   # 同名のメソッド Respawn があっても衝突しない
    set RespawnEnabled = (local:)Respawn   # 本体で使うときも修飾する
```
### 5. `<final>` / `<unique>` / interface の性質（公式ドキュメント）
- `<final>` はクラス（継承禁止）・メソッド（以後 override 禁止）・フィールド（アーキタイプで上書き不可、既定値必須）に付けられる。クラスに付けるときは `my_class := class<final>:` と **class の方に**書く。識別子側（`my_class<final> := class:`）に書くと、v43.00 時点ではエラーにならずに無視され、継承できるままだった（片側だけ確認（v43.00））。interface や struct の型そのものに付けると 3596。interface のメンバーに付けると実装が必須になり、継承先に伝わる。
- `<unique>` の無いクラスは `=` で比較できず map のキーにもなれない。`<unique>` を付けると同一性で比較できる。`<unique>` な interface を1つ実装すればクラスも unique になる。既定値に unique なインスタンスを書いても、生成された各オブジェクトは別々のインスタンスを持つ。
- interface は既定値付きフィールド・本体付きメソッド・`var` を持てる。2つの interface が同じ名前のフィールドを持つと別々の実体になる（`(iface_a:)Power` で区別）。ダイヤモンド継承は可能だが、`class(i, i)` のように同じ interface を直接2回書くと 3592。

### 6. `<final_super>` は「系統」を固定する（公式ドキュメント）
`<final_super>` は継承を禁止するのではなく、「このクラスと子孫の間に中間クラスを挟めない」ことを保証する。`GetCastableFinalSuperClass[base, Instance]` は base を直接継承している `<final_super>` クラス（系統の代表）を返し、無ければ失敗する。Scene Graph の component が「種類ごとに1つ」を判定する仕組みの基盤。

### 7. `description_component` の派生で、message フィールドの既定値を上書きしない（ビルドで確認（v43.10））
- アイテムごとに `description_component` の派生を作り、`var Name<override>:message = 定数` で名前を持たせると、UEFN の外で動かすスタンドアロンの Verse 型チェッカーは通るが UEFN の BuildAll でエラーになった（digest の宣言は `var Name<override>:message = external {}`）。
- `OnAddedToScene` で、`(super:)OnAddedToScene()` の後に `set` する形にすると通った。

```verse
# 断片
item_name_description := class(description_component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        set Name = ItemDisplayName      # message の定数（localizes）
```
- 同じ回、派生に足したフィールド名が既存の名前とぶつかるエラーも UEFN の BuildAll でだけ出た（一般的な名前を避ける。[NameResolutionAndModules](NameResolutionAndModules.md) の 1）。

### 8. 継承できない標準 component の値は `<override>` で調整できない（片側だけ確認（v43.00〜v43.12））
- 武器のトレース component のように継承できず値も書き換えられない型（`class<internal>`、`private var`）は、`<override>` で挙動を変える方式が使えない。代わりに、prefab の初期値を覚えて条件の変化時に値を適用する専用 component を自作し、それを標準 component の隣に付ける。

### 9. `(super:)` は同じ関数の中でしか呼べない（3612）（ビルドで確認（v43.00〜v43.12））
- `(super:)Drop(…)` を別の関数（例: `PlaceInWorld`）から呼ぶと 3612。親の処理を使いたいときは、override した関数の本体から呼ぶ。別の入口が必要なら、親の処理を呼ぶ小さな private 関数を親側に用意する。

### 10. 基底クラスの見直しの観点（片側だけ確認（v43.00〜v43.12。検出スクリプトと読み合わせ））
- 親が持ってはいけない仕事の見分け方: (a) 基底が子の種類をキャストで分岐する、(b) 子の決める値（再生成時に残すか等）で基底が分岐する、(c) 子がすべて override していて基底の中身が使われない、(d) 同じ処理が基底と派生で重複している。基底は「流れ」と「隙間（子が埋める宣言）」だけにする。
- `override` の中で `(super:)` を呼んでいる中身は生きているので、自動検出の対象から外す（誤検出になる）。

## アンチパターン
- 親の実装を呼ぶつもりで `super{}.Method()` と書く。
- override のエラーを消すためにエフェクトを足していく（広げると override でなくなる）。
- 修飾付きの名前でメソッドを定義して、知らないうちに同名メソッドを2つにする。

## 関連
- [VersionMigration](VersionMigration.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
