# 継承・override・super・シャドーイングの規則

> 要約: overrideしたのにエラーが出る、親の処理を呼んだら状態が見えない、名前がかぶって3532になる。そんな継承まわりの困りごとのページです。親の実装を呼ぶのは`(super:)Method()`で、`super{}`とは別物です。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## よくつまずくところ
`super{}.Describe()`と書くと、今のオブジェクトではなく、新しく作った親のインスタンスで実行されます。そのため今の状態が見えませんし、overrideと扱われなくなることもあります。

また、overrideでエフェクトや戻り値の型を広げると、「override対象が見つからない」と「名前の衝突」が同時に出ます。原因が分かりにくいので、2つ並んで出たら広げていないかを疑ってみてください。修飾付きの`(c:)F`を`<override>`なしで書くと、overrideではなく新しいメソッドが増えます。

### 1. `(super:)`と`super{}`は別物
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

`(super:)`なら、同じオブジェクトのまま親の実装を実行できます。`super{}`はインスタンスの生成なので、使うメソッドに`<transacts>`が必要になります。親メソッドが`<reads>`以下だと、その`<transacts>`はエフェクトを広げることになるので、overrideと見なされなくなります。

親のメソッドから呼ぶメソッドも仮想ディスパッチされます。`(super:)`経由で呼んだ親の実装の中からでも、子のoverrideが呼ばれます。

### 2. overrideの規則
継承は単一継承だけです（interfaceは複数指定できます）。overrideするには、`<override>`を付けて同じシグネチャにします。戻り値の型はサブタイプへ絞ることだけできて、エフェクトは広げられません。

親と同じ名前のフィールドをサブクラスで宣言することはできません。abstractでないクラスで本体のないメソッドを宣言すると3591になります。クラスはモジュールの直下でしか定義できないので（クラスや関数の中のクラスは3502）、入れ子にしたい場合はモジュールを使いましょう。

### 3. 修飾付きの名前で定義すると、別のメソッドになる
継承した`F`があるのに、`(sub:)F`を`<override>`なしで書くと、メソッドが2つになります。そうなると`X.F(1)`は3518（複数のオーバーロードが一致）になるので、毎回`X.(base:)F(1)`のように修飾しないといけません。

2つのinterfaceが同じ名前のメンバーを持つときは、`(iface_a:)Run<override>`のように修飾して、別々に実装してあげます。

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

### 4. シャドーイングは全面禁止
外側のスコープと同じ名前を宣言すると、ネストの深さや定義の順番に関係なく3532になります。ローカル変数とフィールド、メソッドとモジュールレベルの関数、入れ子のモジュールと外側の名前、ifやforの中の再宣言も全部対象です。

うっかりやりがちなのが、varに代入するつもりで`Count := 1`と書くことです。正しくは`set Count = 1`です。

名前がかぶってしまう場合に向けて、`(local:)`という修飾子があります。v43のdigestでも、`(local:)Red:float`や`(local:)Prompt:message`のように、引数名が関数やフィールドの名前と重なる所で使われています。なお、識別子の`local`は言語バージョン1で非推奨になりました（→ [VersionMigration](VersionMigration.md)）。

```verse
# 断片
SetRespawn((local:)Respawn:logic):void =   # 同名のメソッド Respawn があっても衝突しない
    set RespawnEnabled = (local:)Respawn   # 本体で使うときも修飾する
```

とはいえ自分のコードでは、まず名前を具体的にする方が読みやすいです（→ [NameResolutionAndModules](NameResolutionAndModules.md)の1）。自分のコードで`(local:)`がコンパイルできるかは、UEFNではまだ確認していません。

### 5. `<final>` / `<unique>` / interfaceの性質
`<final>`はクラス（継承の禁止）、メソッド（以後overrideの禁止）、フィールド（アーキタイプで上書きできない。既定値が必須）に付けられます。

クラスに付けるときは、`my_class := class<final>:`のようにclassの方に書いてください。`my_class<final> := class:`と識別子の側に書くと、v43.00ではエラーにならずに無視されて、継承できるままでした。interfaceやstructの型そのものに付けると3596です。interfaceのメンバーに付けると実装が必須になり、継承先にも伝わります。

`<unique>`の無いクラスは`=`で比較できず、mapのキーにもできません。`<unique>`を付けると同一性で比べられます。`<unique>`なinterfaceを1つ実装すれば、クラスもuniqueになります。既定値にuniqueなインスタンスを書いても、生成されたオブジェクトはそれぞれ別のインスタンスを持ちます。

interfaceは、既定値付きのフィールド、本体付きのメソッド、`var`を持てます。2つのinterfaceが同じ名前のフィールドを持つと別々の実体になるので、`(iface_a:)Power`のように区別します。ダイヤモンド継承はできますが、`class(i, i)`のように同じinterfaceを直接2回書くと3592になります。

### 6. `<final_super>`は「系統」を固定する
`<final_super>`は継承を禁止するものではありません。「このクラスと子孫の間に、中間のクラスを挟めない」ことを保証します。

`GetCastableFinalSuperClass[base, Instance]`は、baseを直接継承している`<final_super>`クラス（系統の代表）を返して、無ければ失敗します。Scene Graphのcomponentが「種類ごとに1つ」を判定する仕組みの土台です。

### 7. `description_component`の派生で、messageの既定値を上書きしない
アイテムごとに`description_component`の派生を作って、`var Name<override>:message = 定数`で名前を持たせると、UEFNの外で動かすスタンドアロンの型チェッカーは通るのに、UEFNのBuildAllではエラーになりました。digestの宣言は`var Name<override>:message = external {}`です。

`OnAddedToScene`で、`(super:)OnAddedToScene()`の後に`set`する形にすると通りました。

```verse
# 断片
item_name_description := class(description_component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        set Name = ItemDisplayName      # message の定数（localizes）
```

同じときに、派生に足したフィールド名が既存の名前とぶつかるエラーも、UEFNのBuildAllでだけ出ました。一般的すぎる名前は避けておきましょう（[NameResolutionAndModules](NameResolutionAndModules.md)の1）。

### 8. 継承できない標準componentの値は`<override>`で調整できない
武器のトレースのcomponentのように、継承もできず値も書き換えられない型（`class<internal>`、`private var`）は、`<override>`で挙動を変えられません。代わりに、prefabの初期値を覚えて、条件が変わったときに値を適用する専用のcomponentを作り、標準のcomponentの隣に付けてあげます。

### 9. `(super:)`は同じ関数の中でしか呼べない（3612）
`(super:)Drop(…)`を`PlaceInWorld`のような別の関数から呼ぶと3612になります。親の処理は、overrideした関数の本体から呼んでください。別の入口が必要なら、親の側に、親の処理を呼ぶ小さなprivate関数を用意します。

### 10. 基底クラスを見直すときの目安
親が持ってはいけない仕事は、次の4つで見分けられます。基底が子の種類をキャストで分岐している。子の決める値（再生成のときに残すかなど）で基底が分岐している。子が全部overrideしていて基底の中身が使われていない。同じ処理が基底と派生で重複している。

基底は「流れ」と「隙間（子が埋める宣言）」だけにしましょう。なお、`override`の中で`(super:)`を呼んでいる中身は使われているので、自動で検出する場合は対象から外してください（誤検出になります）。

## やりがちな失敗
親の実装を呼ぶつもりで`super{}.Method()`と書いてしまう。overrideのエラーを消そうとエフェクトを足して、かえってoverrideでなくなる。修飾付きの名前でメソッドを定義して、知らないうちに同名のメソッドが2つになる。この3つはよくやりがちです。

## 確認したこと
- 公式ドキュメント: 1〜6の規則。
- 片側だけ確認（v43.00）: `<final>`を識別子の側に書くと無視されること（5）。
- ビルドで確認（v43.10）: `description_component`の派生でmessageの既定値を上書きするとBuildAllでエラーになること（7）。
- 片側だけ確認（v43.00〜v43.12）: 8の継承できないcomponentの扱いと、10の見分け方（検出スクリプトと読み合わせ）。
- ビルドで確認（v43.00〜v43.12）: `(super:)`を別の関数から呼ぶと3612になること（9）。
- 未検証: 自分のコードで`(local:)`がコンパイルできるか（digestでの使用例だけ）。

## 関連
- [VersionMigration](VersionMigration.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
