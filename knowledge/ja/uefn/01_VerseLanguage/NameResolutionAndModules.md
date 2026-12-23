# 名前衝突・モジュール公開・ファイル名の一意性

> 要約: 身に覚えのない3588や3532、3593が出て困ったときのページです。Verseはアセットフォルダが自動でモジュールになるので、標準ライブラリや自分の名前とぶつかることがあります。ファイルやフィールド、フォルダを作るときの名前の付け方と公開のしかたを紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 項目ごとの内訳は「確認したこと」（9 は v44.00 のビルドで確認）

## どんなときにぶつかるのか
`Character`、`UI`、`Animations`という名前のアセットフォルダがあると、同じ名前のモジュールができます。すると標準の`Character.WeaponSecondary`入力アクションや、フィールド名の`Animations`と衝突して3588になります。

`Round`（標準の`Round(:float)`がある）、`Character`、`Start`、`Distance`、`Target`のようなよくある名前も、標準関数やクラスのフィールド、引数の名前とぶつかりやすく、3532や3588になります。

`Log`という名前（変数、フィールド、クラス）も、`/Verse.org/Verse`の`Log`関数とぶつかって3588 / 3532になります。記録用のクラスは`probe_log`や`event_log`のような別の名前にしましょう。また、`/Fortnite.com/Devices`を既存のファイルにusingすると、`Animation`などのメンバーと衝突することがあります。

別フォルダのUMG、VFX、Geometry、TextureをVerseから参照すると、v42までは3593（internal module）になっていました。v43.00からは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされています。v43以降で3593が出るかは、v44.00の時点ではまだ確認していません。

3593が出ても、アセットは移動や複製をしないでください。moduleの宣言で公開します（→ [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)）。

このほか、フォルダが違っていても、同じファイル名の.verseがあるとコンパイルエラーになります。

## 直し方と付け方

### 1. ぶつかりやすい名前を避けて、具体的な名前にする
`Animations`は`PlayerAnimations`、`Categories`は`MenuCategories`、`Target`は`TargetRarity`、`Round`は`RoundNumber`のように変えてあげます。引数名やローカル名を、クラスのフィールド名と同じにしないようにもしてください。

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

使う側は`input_bindings.SecondaryAction`のように、このモジュールの名前から読みます。`input_action`の型は`/Verse.org/Assets`にあるので、そのusingも必要です。

### 3. 衝突するusingは避ける
`/Fortnite.com/Devices`のような大きな標準モジュールを足して衝突した場合は、そのデバイスを扱うコードを別のファイルや別のcomponentに分けるか、自作のラッパーモジュールを経由させます。

### 4. アセットフォルダは公開用のmoduleファイルで`<public>`にする
```verse
# 断片
# アセット公開用の .verse ファイル（例）
UI<public> := module:
    Loading<public> := module:
```

フォルダを増やすたびに、追記が必要です。自分で管理していないフォルダのアセットは移動も複製もせず、公開の宣言だけを足しましょう。アセット反映（`EnableVerseAssetReflection`）と組み合わせて、`using { UI.Loading }`のように参照します。

### 5. 1システム = 1モジュールと、アクセス指定子の使い分け
全部のシステムを`XxxSystem<public> := module {}`として宣言しておくと、ほかのシステムは`using { XxxSystem }`で再利用できます。

システム内の補助の拡張メソッドは`<internal>`にします。こうすると、同じ名前の拡張メソッドを複数のシステムで定義してもぶつかりません。派生に実装させるフックは`<protected>`、状態は`<private>`、エディタに出すものは`<public>`と`@editable`にします。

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

### 6. .verseのファイル名はプロジェクト全体で一意
新しく作る前に、Content全体を大文字小文字を無視して検索しておきましょう。名前を変えたときは、Verseと文書の中の古い名前の参照を全部検索してください。

### 7. モジュールとusingのルール
まず、フォルダ名（= モジュール名）を数字で始めると3005になります（`invalid module name '01_…'`）。番号で並べたい場合は、`Z01_…`のように英字で始めてください。

次に、.verseを置いたフォルダと、同じ名前のアセット用フォルダは混ぜないでください。.verseを置くとそのフォルダ名がinternalのVerseモジュールになります。同じフォルダの下のアセット（例えば`<フォルダ>/Prefabs`のprefab）から作られる型と衝突して、ビルドが壊れました。

`<機能>Code`と`<機能>`のように、コード用とアセット用で名前を分けて移したら通りました。どうしても同じ名前にする場合は、モジュールを`<public>`で公開する手もあります（UEFNではまだ確認していません）。

別の親フォルダの下に、トップレベルのSystemと同じ名前のフォルダを作るのも避けてください。`FooSystem/`があるのに`_Test/FooSystem/`を作ると、`FooSystem`というモジュールが2つできて、`using { FooSystem }`が3588（曖昧）になります。`_Test/FooSystemTest/`のように名前を変えてあげましょう。

.verseを別フォルダへ移すと、中のcomponentのクラスパスが`<旧フォルダ>-<クラス>`から`<新フォルダ>-<クラス>`に変わります。配置済みのentityには古いパスのcomponentが残るので、付け直しが必要です。移動は、配置を始める前に済ませておきましょう。

フォルダ名がそのままモジュール名になるので、同じフォルダの.verseどうしはimportなしで参照できます。ただし`using { /Fortnite.com/Devices }`などはファイル単位なので、ファイルを分けたら各ファイルに書いてください。

`using`を書けるのは、ファイルとモジュールのトップレベルだけです。classの本体の中は3537、関数の中で式として書くと3669になります。例外として、関数の中で`using{LocalObj}`のようにローカル変数や引数を指定すると、そのメンバーを修飾なしで書けます（そのブロックの中の、書いた行より後だけです）。

入れ子のモジュールのimportは親から順に書きます。`using { Child }`を親より先に書くと3506です。`using { Parent.Child }`と直接書いても大丈夫です。パスは大文字小文字を区別するので、間違えると3587になります。

モジュールの本体には定義しか書けません（式は3560）。データの定義は型を明示する必要があり、`Limit := 100`は3547です。モジュールは値ではないので、変数や引数にできません。差し替えたい場合は、interfaceとインスタンスにします。

モジュールどうしの循環importは禁止です。v44.10のビルドでは、1ファイルの中で互いに`using`する2つのモジュールがエラーになりませんでしたが、これには頼らないでください。共通の型やinterfaceを第3のモジュールに出して、依存を一方向にしましょう。

`Alias := import(/Path)`で、モジュールの別名を作れます（モジュールスコープのみ）。`(M:)F`の修飾は、すでにスコープにあるFのどれかを指定するだけなので、usingが無いとunknown identifierになります。`Top.M.F()`のようなドット区切りなら、usingは要りません。

usingした2つのモジュールに同じ名前があると、修飾なしの参照は3588 / 3532になります。注意したいのは、標準ライブラリに後から追加された名前ともぶつかることです。自作の配列拡張の`Last`と標準の`Last`がその例で、UEFNの更新で突然ビルドが壊れる典型的な原因です。ぶつかったら`MyModule.(MyModule:)Last(X)`のように修飾します。

ローカル変数や引数に`(local:)X`と書くと、外のモジュールに後から追加された名前との衝突を防げると考えられます（まだ確認していません）。v43のdigest自体が引数名に使っている修飾子です（→ [InheritanceAndOverride](InheritanceAndOverride.md)の4）。ただ、読みやすさを考えると、まずは1の具体的な名前で避けるのがオススメです。

エラー番号で見分けると、3532（AmbiguousDefinition）は定義する側の衝突、3588（AmbiguousIdentifier）は使う側の曖昧さです。アクセス指定子のルールは[AccessSpecifiers](AccessSpecifiers.md)を見てください。

### 8. 実際にぶつかった例
共有ライブラリの関数の中のローカル変数`Character`が、取り込み先のプロジェクトの`Character`モジュールとぶつかってエラーになりました。配る側のコードでは、`FortCharacter`のように具体的な名前にしましょう。ライブラリ単体の検査では出ないので、取り込み先と合わせて検査してください。

enumの値の名前も、標準関数と同じ名前は避けましょう。例えば`Floor`は標準の`Floor()`と重なるので`InvisibleFloor`にしました。これは先に避けただけで、エラーになるかは確かめていません。

派生クラスに足したフィールド名が既存の名前とぶつかるエラーは、外部の型チェッカーでは出ず、UEFNのBuildAllでだけ出ました。詳しくは次の2つを見てください（[InheritanceAndOverride](InheritanceAndOverride.md)の7、[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)の5）。

関数の引数名`Sound`が、アセットのモジュール`/<Project>/Sound`とぶつかって3588 / 3532になったこともあります。`CompleteSound`のような名前に直しました。組み込みの`Join`はenumの値の名前や変数名に使えません。`BoostAt`というフィールドと関数のように、同じ名前のフィールドと関数もぶつかります。

引数、変数、フィールド、関数の名前は、アセットのモジュール名（`Sound`、`Texture`、`Animations`など）と組み込み関数の名前の両方を避けてください。衝突は呼び出し側のエラーとして出るので、別ファイルの定義側が原因だと気づきにくいです。

### 9. 標準モジュールに後から入った`UI`との衝突
v44.00で`/Verse.org/SceneGraph`に`UI`という子モジュールが入りました（v44.00の時点では中身は空です）。自分のプロジェクトに`UI`フォルダがあり、それを参照するファイルで`using { /Verse.org/SceneGraph }`もしていると、`UI`が3588「Ambiguous identifier」になります。`using { UI.Sub }`でも、本文の`UI.Sub.X`でも同じです。

直し方は、親のモジュールから書くことです。`UI`を含むフォルダが`Parent`なら`using { Parent.UI.Sub }`にします。プロジェクト自身のモジュールからの相対パスで書いて、アカウント名を含むパスは書かないでください。

```verse
# 断片（Parent は自分のプロジェクトのモジュール）
using { /Verse.org/SceneGraph }
# using { UI.Sub }          # v44.00 では 3588
using { Parent.UI.Sub }     # 親モジュールから書けば 1 つに決まる
```

空のモジュールはダイジェストに載らないので、ダイジェストを読むだけの外部の型チェッカーでは見つけられません。UEFNのBuildAllで確かめてください。

v44.00で入った`/Fortnite.com/UI/Map`のような名前でも、同じことが起こるかもしれません（自分で`Map`を定義していて`/Fortnite.com/UI`をusingするファイル。UEFNではまだ確認していません）。`UI`や`Map`のような一般的な名前のフォルダを使うなら、usingは親から書く習慣にしておくのがオススメです。

また、v44.00では、型を定義したモジュールと、その型の別名を定義したモジュールを両方usingしたファイルで出ていた`Ambiguous identifier`が直りました。別名と元の型は1つの型として扱われて、元の型が優先されます。直ったのは型の曖昧さだけです。関数や演算子の曖昧さ（3518。→ [SpatialMathTypes](SpatialMathTypes.md)の8）は別の問題として残っています。

### 10. v43以降で確かめ直したい点
次の内容は、v43で変わった可能性があり、UEFNではまだ確認していません。v43で、リフレクトされたアセットを持つモジュールがプロジェクト全体から見えるようになったため、新しい名前の衝突が出るかもしれません。逆に、4の公開の宣言が要らなくなる場合もあります。衝突したら修飾子を付けるか、usingを見直しましょう。

また、v43のVerseマテリアルの継承で、同じ名前の拡張メソッドがぶつかったり、修飾付きのメンバーアクセスがunknown memberになる場合があります。

v43.00では、配列の`Last[]` / `Last[OffsetFromLast]`が`/Verse.org/Verse`に追加されました（`@available{MinUploadedAtFNVersion := 4300}`）。自作の`Last`拡張メソッドがあるプロジェクトは、衝突しないかを確認してください。7で話した「後から追加された名前」の実例です。

## やりがちな失敗
フォルダを`01_…`のように数字で始めてしまう（3005）。.verseとprefabなどのアセットを同じ名前のフォルダの下に混ぜて、ビルドが壊れる。テスト用フォルダの下に本体と同じ名前のSystemフォルダを作って、`using`が曖昧になる。

componentを配置した後で.verseを別フォルダへ移すと、配置済みのcomponentが古いまま残ります。`Character`、`UI`、`Round`、`Start`のような一般的な名前を、モジュール名やフィールド名、列挙子に使ってしまうのもよくある形です。

3593を避けようとしてアセットをコード用のフォルダへ複製や移動をすると、参照切れの原因になります。`ToMessage`のような同じユーティリティを、複数のファイルで`<public>`に定義してしまうのも避けましょう。

## 確認したこと
- 公式ドキュメント: 7のフォルダ名とモジュール、`using`の書ける場所、入れ子のimport、モジュール本体の制限、循環importの禁止、別名、修飾、同名の衝突のルール。v43.00のリリースノートの可視性の変更と、v44.00のリリースノートの型の別名の修正（9）。
- ビルドで確認（v43.00）: `Log`という名前の衝突。.verseのフォルダと同名のアセットフォルダを混ぜるとビルドが壊れ、名前を分けると通ること（7）。
- 確認済み（v43.00）: 数字で始まるフォルダ名が3005になること（7）。
- 片側だけ確認（v43.00）: テスト用の同名フォルダで3588になること（外部の型チェッカーのみ。UEFNのビルドは未確認）。ライブラリのローカル変数`Character`の衝突（8）。
- 片側だけ確認（v44.10）: 1ファイル内の循環`using`がエラーにならないこと（7）。
- 片側だけ確認: v42までの3593の件は、元の記録に版がありません。
- ビルドで確認（v43.10）: 派生クラスのフィールド名の衝突がBuildAllだけで出ること（8）。
- ビルドで確認（v43.00〜v43.10）: 引数名`Sound`とアセットモジュールの衝突（8）。
- ビルドで確認（v44.00）: `UI`モジュールの衝突（9）。
- digestの宣言（v43）: `Last[]`の追加（10）。
- 未検証: v43以降の3593（v44.00時点）、同名フォルダを`<public>`にする方法、`(local:)`による衝突の回避、enumの値名`Floor`の衝突、`Map`の衝突、10の残りの内容。

## 関連
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [AccessSpecifiers.md](AccessSpecifiers.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
