# クラスの初期化（フィールドの初期化式・block・アーキタイプ・コンストラクタ）

> 要約: フィールドのデフォルト値で関数を呼んで3582が出たときや、計算で初期値を作りたいときに読む、クラスの初期化の書き方を紹介します。
> 対象: UEFN v43.00

## つまずきやすいところ

`var Data:foo = MakeFoo()`と書くと、3582の「divergent calls cannot define data-members」になります。MakeFooが`<computes>`の純粋な関数でも同じです。必ず終わると保証できない関数の呼び出しは、データメンバーの初期値に使えないためです。

v43.00で、前に宣言した`<final>`で非`@editable`のフィールドを、初期化式から参照できるようになりました。これは3582の決まりとは別の話で、関数呼び出しが解禁されたわけではありません。混同しやすいので気を付けてください。

## 初期化の書き方

### 1. 初期化式に書けるもの

| 書けます | 書けません |
|---|---|
| リテラル、アーキタイプ構築（`foo{}`、`array{}`、`map{}`、`false`） | 自作の関数・メソッドの呼び出し（3582。エフェクトに関係なく書けません） |
| （v43以降）前に宣言した`<final>`かつ非`@editable`のフィールドの参照 | スーパータイプのフィールド、自分自身の参照（v43でも不可） |
| 標準の`<converges>`関数の呼び出し（`MakeProxyListenable`、`MakeColorFromHex`など） | `<converges>`の付いていない標準関数の呼び出し（`Sqrt`、`ToString`など。3582） |
| 組み込みの演算子（int・floatなどの`+` `*`） | 自作の型に定義した演算子と、vector3の`+`など（関数呼び出し扱いで3582） |
| | `set`（アーキタイプ内も含みます） |

### 2. 「関数を呼べない」と「v43の`<final>`フィールド参照」は別の規則

| | 関数呼び出しの禁止（3582） | v43.00の`<final>`フィールド参照 |
|---|---|---|
| 何を制限するか | 初期化式の中の関数呼び出し | 初期化式の中で、同じインスタンスの別のフィールドを読むこと |
| 許される範囲 | 標準の`<converges>`関数だけです | 前に宣言した・`<final>`・非`@editable`の3条件を満たすフィールドだけです |

`<final>`のフィールドは、`foo{X := 1}`のようなアーキタイプで上書きできず、デフォルト値が必須です。そのため、宣言した時点で値が1つに決まります。逆に、非`<final>`は生成時に上書きでき、`@editable`はエディタの値が後から入り、スーパータイプのフィールドはサブクラスが上書きできます。この3つは、v43以降も初期化式から参照できません。

```verse
grid := class:
    Columns<final>:int = 8
    Rows<final>:int = 4
    Cells:int = Columns * Rows          # v43 以降で可（組み込みの演算子）
    # Area:int = Multiply(Columns, Rows) # 関数呼び出しは不可（3582）
```

このように、組み込みの演算子で前のフィールドから値を作れます。自作の型に定義した演算子（[オーバーロードの規則](OverloadRules.md)）は関数呼び出しに数えられて3582になります。v44.10の型チェッカーでは、vector3の`+`も同じ3582です。一方、colorの`*`のようにdigestで`<converges>`が付いている演算子は使えます。

初期化式で呼べるのは、`MakeProxyListenable`のように、digestで`<converges>`が付いている標準の関数だけです。v44.10の型チェッカーでは、`MakeColorFromHex`や`MakeRotationFromYawPitchRollDegrees`は通り、`<converges>`の無い`Sqrt`や`ToString`は3582になりました。`<converges>`は自作の関数には付けられないので、参照した値を自作関数に渡す書き方は、v43以降も3582です。`MakeProxyListenable`には渡せます（[自前eventの待ち方](CustomEventsAndAwaitLoops.md)の3）。

`GetComponent[...]`のように実行時に取る値は、v43以降も初期化式では取れません。ダミーで初期化しておいて、`block:`やOnBeginで`set`してあげましょう（[成否と理由の返し方](OutcomeTypes.md)の5）。

### 3. 計算が必要な値は`block:`で入れる

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# レベルごとの必要経験値の表を持つ class。使う側が NeededFor で引く
level_table<public> := class:
    MaxLevel<public>:int = 10
    var Table:[]int = array{}          # 初期化式では空にしておく（関数は呼べない）

    # block は生成のたびに実行される。計算が要る値はここで set する
    block:
        set Table = BuildTable()

    # block から呼ぶ関数は <transacts> にする
    BuildTable<public>()<transacts>:[]int =
        for (Level := 1..MaxLevel):
            Level * 100

    # 範囲外は失敗する。呼んだ側が失敗コンテキストで引く
    NeededFor<public>(Level:int)<decides><transacts>:int =
        Table[Level - 1]

# 使う側の class
level_display<public> := class:
    Table<public>:level_table = level_table{}

    Show<public>(Level:int):void =
        Needed := Table.NeededFor[Level] or 0
        Print("次のレベルまで {Needed}")
```

レベルごとの必要経験値の表は計算が要るので、初期化式では空の配列にして、blockの中で`set`しています。blockはインスタンスを生成するたびに実行されます。

blockの中には、次の決まりがあります。

- 失敗する可能性がある式、`<suspends>`の呼び出し、`return`は書けません（deferは書けます）。
- blockから呼ぶ関数は`<transacts>`にします。指定子なしのままだとno_rollback扱いになってエラーになります（[エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)の6）。
- blockを書けるのはclassだけです（interface・struct・moduleには書けません）。
- クラスに宣言したエフェクトは超えられません。`class<computes>`のblockに`set`を書くとエラーなので、指定なしか`<transacts>`にしてください。

特に気を付けたいのが実行順です。継承関係があると、v44.10のセッションでは、Verse VMを使う場合も使わない場合も、スーパークラスのblockが先に実行されました。ただ、公式ドキュメントでは、Verse VMはサブクラスのblockを先に実行するとされています。blockの順番に依存するコードや、デフォルト値どうしが依存し合う書き方は避けましょう。

blockは、生成と同じトランザクションの中で実行されます。失敗コンテキストの中で生成して、そのあとの条件が失敗すると、blockの中の書き換えもロールバックされます。

### 4. アーキタイプの中では`set`できない。複数のフィールドで使う計算結果は`let:`

`x{...}`のようなアーキタイプの中では`set`が使えず、各フィールドは`:=`で1回だけ初期化します。複数のフィールドで同じ計算結果を使いたいときは、アーキタイプの中に`let:`節を置いてあげましょう（書けるのは宣言だけです）。

### 5. `<constructor>`関数で検証付きの生成をする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 座席番号を持つチケット
ticket<public> := class:
    Seat<public>:int

# 検証付きで作るコンストラクタ（module 直下に置く）
MakeTicket<public><constructor>(Seat:int)<transacts><decides> := ticket:
    Seat := block:
        Seat >= 1                        # 検証に失敗すると生成自体が失敗
        Seat

# 受付の class。申し込みの処理から Issue を呼ぶ
ticket_office<public> := class:
    var Issued:[]ticket = array{}

    Issue<public>(Seat:int):void =
        # 呼び出しは <constructor> を付けず、失敗コンテキストで呼ぶ
        if (T := MakeTicket[Seat]):
            set Issued += array{T}
            Print("座席 {T.Seat} を発行")
        else:
            Print("座席番号が不正")
```

MakeTicketは、座席番号が1未満だと生成そのものが失敗するコンストラクタです。呼ぶ側は`<constructor>`を付けず、失敗コンテキストで呼びます。

コンストラクタは失敗でき（`<decides>`）、オーバーロードもできます。`<suspends>`は付けられません。サブクラスのコンストラクタは、自分のフィールドを先に初期化して、最後に親のコンストラクタへ委譲します。

同じクラスの別のコンストラクタへ委譲する場合は、先に書いたフィールドが残ります。委譲先が同じフィールドに書いても、先に書いた値が残ります。公式ドキュメントでは「委譲より前の初期化は無視される」とありますが、v43.00のセッションでは逆に、先に書いた値が残りました。

```verse
probe_data := class:
    A:int = 0
    B:int = 0
MakeP<constructor>(X:int) := probe_data:
    A := X
    B := X
MakeQ<constructor>(X:int) := probe_data:
    B := 99                              # 委譲の前に書く
    MakeP<constructor>(X)
# MakeQ(1) の結果: A = 1, B = 99（B は委譲先の 1 で上書きされない）
```

この動きのおかげで、セーブデータの「コピー用コンストラクタへ委譲しつつ、一部だけ上書きする」書き方がそのまま使えます（[セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)の2）。

標準の複製コンストラクタでも使えます。v43のCloneCameraLens / CloneCameraBody / CloneCameraStateは、そのまま呼ぶと元と同じ値の複製になります。下のように委譲の前に焦点距離だけ85mmと書くと、そこだけ違う複製ができます。絞りなど他の値は元のままです。カメラ側の使い方は`../03_UI_Presentation`を参照してください。

```verse
MakeTeleLens<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0       # 委譲の前に書いたものが残る
    CloneCameraLens<constructor>(Src)
```

### 6. クラス・interfaceに付けたエフェクトは「生成のエフェクト」

`class<computes>`や`struct<transacts>`は、生成するときに許されるエフェクトを表します。`class<decides>`と`class<suspends>`は3512、パラメトリッククラスの`<converges>`は3565になります。失敗する生成をしたい場合は、`<constructor>`関数を`<transacts><decides>`で書いてください。

また、`interface<transacts>`を継承するクラスには少なくとも`<transacts>`が必要で、`class<computes>(that_interface)`はエラーです。

### 7. `<concrete>`はすべてのフィールドにデフォルト値を要求する

interfaceからデフォルト値の無いフィールドを継承した場合は、`Field<override>:int = 0`のように値まで書かないと3519になります。varや関数型のフィールドも同じです。`<concrete>`はサブクラスにも引き継がれるので、サブクラスに`<concrete>`と書いていなくても、足したフィールドにはデフォルト値が要ります（3519）。`creative_device`を継承したデバイスも同じです。くわしくは[concrete](../../verse-language/concrete.md)にまとめています。

### 8. componentの`OnBeginSimulation` / `OnSimulate`で取得してよいのは「自分のentityと子孫」だけ

Find系や親、Playspaceなど、他のentityから取る処理は、ラウンド開始後（開始イベント）まで待ちましょう。その前だと、相手の初期化がまだ終わっていないことがあります。取ったものは「取得済みか」をoptionで持って、使う前に確かめ、まだなら取り直すかログを残してください。

デバイスの関数は、`OnSimulate`で`SubscribeRoundStarted`をサブスクライブして、渡した関数の中で呼び始めます（[Verseからクリエイティブデバイスを参照する方法と配置の管理](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)の0）。

確認用の関数を、先に共通部品として用意しておくのがオススメです。依存先のcomponentが見つかるまでログを出しながら待つ関数と、失敗を「初期化失敗」の一覧に残す関数です。一覧を見れば、エラーが出ないまま止まった場所にも気づけて、通しテストでは0件を合格の基準にできます。

また、後からシーンに加わるentity（prefabを生成した直後など）のtransformは原点になります。近くのものを探す処理など、位置に頼る初期化は、見つかるまで再試行して遅らせてください。

### 9. UMGのVerseフィールドを足したら、構築する箇所で初期値を入れる（3600）

ウィジェットに色やマテリアル型のフィールドを足すと、ウィジェットを作る箇所に初期値が無くて3600になります。作る側の関数で初期化してあげましょう。アイコンはマテリアルのテクスチャパラメータにすると、丸く切り抜く処理もマテリアル側でできます。

## やってしまいがちな書き方

ヘルパー関数でデフォルト値を作ろうとして3582が出ても、エフェクト指定子の付け替えでは直りません。`block:`か`<constructor>`に移してください。また、v43の`<final>`フィールド参照を「何でも計算できるようになった」と読むことや、親子のblockの順番を当てにすることも避けましょう。

## 関連
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [OutcomeTypes.md](OutcomeTypes.md)
- [SaveDataPatterns.md](SaveDataPatterns.md)
- [ClassAndTypeDesign.md](ClassAndTypeDesign.md)
