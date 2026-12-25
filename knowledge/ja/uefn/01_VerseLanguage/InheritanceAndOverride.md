# 継承・override・super・シャドーイングの規則

> 要約: overrideしたのにエラーが出る、親の処理を呼んだら状態が見えない、名前がかぶって3532になる。そんな継承まわりの困りごとのページです。親の実装を呼ぶのは`(super:)Method()`で、`super{}`とは別物です。
> 対象: UEFN v43.00

## よくつまずくところ
`super{}.Describe()`と書くと、今のオブジェクトではなく、新しく作った親のインスタンスで実行されます。そのため今の状態が見えませんし、overrideと扱われなくなることもあります。

また、overrideでエフェクトや戻り値の型を広げると、「override対象が見つからない」と「名前の衝突」が同時に出ます。原因が分かりにくいので、2つ並んで出たら広げていないかを疑ってみてください。`(c:)F`のように前に型を付けた名前を`<override>`なしで書くと、overrideではなく新しいメソッドが増えます。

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

`(super:)`なら、同じオブジェクトのまま親の実装を実行できます。`super{}`は、親を`親{}`と作るのと同じ扱いです。親のクラスに指定子が無ければ、指定子なしか`<transacts>`のメソッドでだけ使えて、`<computes>`や`<reads>`のメソッドに書くと3512になります。だからといって`<transacts>`に変えると、親のメソッドが`<reads>`以下の場合はエフェクトを広げることになるので、overrideと見なされなくなります（3523）。くわしくは[super](../../verse-language/super.md)にまとめています。

親のメソッドの中で呼ぶメソッドも、実際の型に合わせて選ばれます（仮想ディスパッチ）。`(super:)`経由で呼んだ親の実装の中からでも、子のoverrideが呼ばれます。

### 2. overrideの規則
継承は単一継承だけです（interfaceは複数指定できます）。overrideするには、`<override>`を付けて同じシグネチャにします。戻り値の型はサブタイプに狭められますが、エフェクトは広げられません。

親と同じ名前のフィールドを、`<override>`なしでサブクラスに宣言することはできません（3532）。abstractでないクラスで本体のないメソッドを宣言すると3591になります。クラスはモジュールの直下でしか定義できないので（クラスや関数の中のクラスは3502）、入れ子にしたい場合はモジュールを使いましょう。

### 3. 前に型を付けた名前で定義すると、別のメソッドになる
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

名前がかぶってしまう場合に向けて、`(local:)`という修飾子があります。v43のdigestでも、`(local:)Red:float`や`(local:)Prompt:message`のように、引数名が関数やフィールドの名前と重なる所で使われています。なお、識別子の`local`は言語バージョン1で非推奨になりました（→ [UEFNバージョン更新時のVerse API移行](VersionMigration.md)）。

```verse
SetRespawn((local:)Respawn:logic):void =   # 同名のメソッド Respawn があっても衝突しない
    set RespawnEnabled = (local:)Respawn   # 本体で使うときも修飾する
```

とはいえ自分のコードでは、まず名前を具体的にする方が読みやすいです（→ [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)の1）。

### 5. `<final>` / `<unique>` / interfaceの性質
`<final>`はクラス（継承の禁止）、メソッド（以後overrideの禁止）、フィールド（アーキタイプで上書きできない。デフォルト値が必須）に付けられます。

クラスに付けるときは、`my_class := class<final>:`のようにclassの方に書いてください。`my_class<final> := class:`と識別子の側に書くと、v44.10の型チェッカーでは3596になります。v43.00ではエラーにならずに無視されて、継承できるままでした。interfaceやstructの型そのものに付けると3596です。interfaceのメンバーに付けると実装が必須になり、継承先にも伝わります。

`<unique>`の無いクラスは`=`で比較できず、mapのキーにもできません。`<unique>`を付けると同じインスタンスかどうかで比べられます。`<unique>`なinterfaceを1つ実装すれば、クラスもuniqueになります。デフォルト値にuniqueなインスタンスを書いても、生成されたオブジェクトはそれぞれ別のインスタンスを持ちます。

interfaceは、デフォルト値付きのフィールド、本体付きのメソッド、`var`を持てます。2つのinterfaceが同じ名前のフィールドを持つと別々の実体になるので、`(iface_a:)Power`のように区別します。ダイヤモンド継承はできますが、`class(i, i)`のように同じinterfaceを直接2回書くと3592になります。

### 6. `<final_super>`は継承の禁止ではない
`<final_super>`は継承を禁止するものではありません。「このクラスは基底の直接の子で、基底との間に別のクラスを後から挟まない」ことを保証します。

`GetCastableFinalSuperClass[base, Instance]`は、baseを直接継承している`<final_super>`クラス（その種類の代表になるクラス）を返して、無ければ失敗します。Scene Graphのcomponentが「種類ごとに1つ」を判定する仕組みの土台です。

### 7. `description_component`の派生で、messageのデフォルト値を上書きしない
アイテムごとに`description_component`の派生を作って、`var Name<override>:message = 定数`で名前を持たせると、UEFNの外で動かすスタンドアロンの型チェッカーは通るのに、UEFNのBuildAllではエラーになります（v43.10）。digestの宣言は`var Name<override>:message = external {}`です。

`OnAddedToScene`で、`(super:)OnAddedToScene()`の後に`set`する形にすると通ります。

```verse
item_name_description := class(description_component):
    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        set Name = ItemDisplayName      # message の定数（localizes）
```

派生に足したフィールド名が既存の名前とぶつかるエラーも、UEFNのBuildAllでだけ出ることがあります。一般的すぎる名前は避けておきましょう（[名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)の1）。

### 8. 継承できない標準componentの値は`<override>`で調整できない
武器のトレースのcomponentのように、継承もできず値も書き換えられない型（`class<internal>`、`private var`）は、`<override>`で挙動を変えられません。代わりに、prefabの初期値を覚えて、条件が変わったときに値を適用する専用のcomponentを作り、標準のcomponentの隣に付けてあげます。

### 9. `(super:)`は同じ関数の中でしか呼べない（3612）
`(super:)Drop(…)`を`PlaceInWorld`のような別の関数から呼ぶと3612になります。親の処理は、overrideした関数の本体から呼んでください。別の関数からも親の処理を使いたい場合は、親の側で、その処理を小さな`<protected>`関数に分けておき、子からはその関数を呼びます。

### 10. 基底クラスを見直すときの目安
親が持ってはいけない仕事は、次の4つで見分けられます。基底クラスが子の種類をキャストで調べて分岐している。子の決める値（再生成のときに残すかなど）で基底クラスが分岐している。子が全部overrideしていて基底クラスの中身が使われていない。同じ処理が基底クラスと派生クラスで重複している。

基底クラスに置くのは、共通の流れと、子が実装するメソッドの宣言だけにしましょう。なお、`override`の中で`(super:)`を呼んでいる中身は使われているので、自動で検出する場合は対象から外してください（誤検出になります）。

## やりがちな失敗
親の実装を呼ぶつもりで`super{}.Method()`と書いてしまう。overrideのエラーを消そうとエフェクトを足して、かえってoverrideでなくなる。前に型を付けた名前でメソッドを定義して、知らないうちに同名のメソッドが2つになる。この3つはよくやりがちです。

## 関連
- [UEFNバージョン更新時のVerse API移行](VersionMigration.md)
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
