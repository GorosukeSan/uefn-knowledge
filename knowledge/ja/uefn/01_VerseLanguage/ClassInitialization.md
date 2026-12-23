# クラスの初期化（フィールドの初期化式・block・アーキタイプ・コンストラクタ）

> 要約: フィールドの既定値で関数を呼んで3582が出たときや、計算で初期値を作りたいときに読む、クラスの初期化の書き方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 8 は片側だけ確認、節 9 はビルドで確認。項目ごとの内訳は「確認したこと」）

## つまずきやすいところ

`var Data:foo = MakeFoo()`と書くと、3582の「divergent calls cannot define data-members」になります。MakeFooが`<computes>`の純粋な関数でも同じです。止まることを証明できない呼び出しでは、データメンバーを決められないためです。

v43.00で、前に宣言した`<final>`で非`@editable`のフィールドを、初期化式から参照できるようになりました。これは3582の決まりとは別の話で、関数呼び出しが解禁されたわけではありません。混同しやすいので気を付けてください。

## 初期化の書き方

### 1. 初期化式に書けるもの

| 書けます | 書けません |
|---|---|
| リテラル、アーキタイプ構築（`foo{}`、`array{}`、`map{}`、`false`） | 関数・メソッドの呼び出し（3582。エフェクトに関係なく不可。標準の`MakeProxyListenable`を除きます） |
| （v43以降）前に宣言した`<final>`かつ非`@editable`のフィールドの参照 | スーパータイプのフィールド、自分自身の参照（v43でも不可） |
| 標準の`MakeProxyListenable`の呼び出し | 自作関数の呼び出し |
| 組み込みの演算子（int・floatなどの`+` `*`） | 自作の型に定義した演算子（`operator'+'`など。関数呼び出し扱いで3582） |
| | `set`（アーキタイプ内も含みます） |

### 2. 「関数を呼べない」と「v43の`<final>`フィールド参照」は別の規則

| | 関数呼び出しの禁止（3582） | v43.00の`<final>`フィールド参照 |
|---|---|---|
| 何を制限するか | 初期化式の中の関数呼び出し | 初期化式の中で、同じインスタンスの別のフィールドを読むこと |
| 理由 | 停止性を証明できないためです | 初期化の時点で値が決まっていないフィールドを読ませないためと考えられます |
| 許される範囲 | 標準の`MakeProxyListenable`だけです | 前に宣言した・`<final>`・非`@editable`の3条件を満たすフィールドだけです |

`<final>`のフィールドは、`foo{X := 1}`のようなアーキタイプで上書きできず、既定値が必須です。そのため、宣言した時点で値が1つに決まります。逆に非`<final>`は生成時に上書きされる可能性があり、`@editable`はエディタの値が後から入り、スーパータイプのフィールドはサブクラスが上書きする可能性があります。v43の条件は、この3つを除いたものと読めます。

```verse
# 断片
grid := class:
    Columns<final>:int = 8
    Rows<final>:int = 4
    Cells:int = Columns * Rows          # v43 以降で可（組み込みの演算子。UEFN のビルドでは未検証）
    # Area:int = Multiply(Columns, Rows) # 関数呼び出しは不可（3582）
```

このように、組み込みの演算子で前のフィールドから値を作れます。ただし、UEFNのビルドではまだ確認していません。自作の型に定義した演算子（[OverloadRules](OverloadRules.md)）は関数呼び出しに数えられて3582になります。vector3のような標準APIの型の演算子も、同じく3582になる可能性があります。

初期化式で呼べるのは、`MakeProxyListenable`のような標準の`<converges>`関数に限られると考えて書いてください。`<converges>`は自作の関数には付けられないので、参照した値を自作関数に渡す書き方は、v43以降も3582です。`MakeProxyListenable`には渡せます（[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)の3）。

`GetComponent[...]`のように実行時に取る値は、v43以降も初期化式では取れません。ダミーで初期化しておいて、`block:`やOnBeginで`set`してあげましょう（[OutcomeTypes](OutcomeTypes.md)の5）。

### 3. 計算が必要な値は`block:`で入れる

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# レベルごとの必要経験値の表を持つ class。使う側が NeededFor で引く
level_table<public> := class:
    MaxLevel<public>:int = 10
    var Table:[]int = array{}          # 初期化式は安く作るだけ（関数は呼べない）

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

- 失敗する式、`<suspends>`の呼び出し、`return`は書けません（deferは書けます）。
- blockから呼ぶ関数は`<transacts>`にします。指定子なしのままだとno_rollback扱いになってエラーになります（[EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)の6）。
- blockを書けるのはclassだけです（interface・struct・moduleには書けません）。
- クラスに宣言したエフェクトは超えられません。`class<computes>`のblockに`set`を書くとエラーなので、指定なしか`<transacts>`にしてください。

特に気を付けたいのが実行順です。継承関係があると、Verse VMはサブクラスのblockを先に、Blueprint VMはスーパークラスのblockを先に実行します。blockの順番に依存するコードや、既定値どうしが依存し合う書き方は避けましょう。

生成と同じトランザクションに乗るので、失敗コンテキストで生成すると、blockの副作用も巻き戻る可能性があります。blockにno_rollbackな処理を入れた場合は、そのクラスを失敗コンテキストで生成できなくなると考えられます。

### 4. アーキタイプの中では`set`できない。共通の中間値は`let:`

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

同じクラスの別のコンストラクタへ委譲する場合は、先に書いたフィールドが残ります。委譲先が同じフィールドに書いても、先に書いた方が勝ちます。公式ドキュメントでは「委譲より前の初期化は無視される」とありますが、実際の動きは逆でした。ビルドも通ります。

```verse
# 断片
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

この動きのおかげで、セーブデータの「コピー用コンストラクタへ委譲しつつ、一部だけ上書きする」書き方がそのまま使えます（[SaveDataPatterns](SaveDataPatterns.md)の2）。

標準の複製コンストラクタでも使えます。v43のCloneCameraLens / CloneCameraBody / CloneCameraStateは、そのまま呼ぶと元と同じ値の複製になります。下のように委譲の前に焦点距離だけ85mmと書くと、そこだけ違う複製ができます。絞りなど他の値は元のままです。カメラ側の使い方は`../03_UI_Presentation`を参照してください。

```verse
# 断片
MakeTeleLens<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0       # 委譲の前に書いたものが残る
    CloneCameraLens<constructor>(Src)
```

### 6. クラス・interfaceに付けたエフェクトは「生成のエフェクト」

`class<computes>`や`struct<transacts>`は、生成するときに許されるエフェクトを表します。`class<decides>`と`class<suspends>`は3512、パラメトリッククラスの`<converges>`は3565になります。失敗する生成をしたい場合は、`<constructor>`関数を`<transacts><decides>`で書いてください。

また、`interface<transacts>`を継承するクラスには少なくとも`<transacts>`が必要で、`class<computes>(that_interface)`はエラーです。

### 7. `<concrete>`はすべてのフィールドに既定値を要求する

interfaceから既定値の無いフィールドを継承した場合は、`Field<override>:int = 0`のように値まで書かないと3519になります。varや関数型のフィールドも同じです。ちなみに、concreteクラスのサブクラスは、concreteでなくて大丈夫です。

### 8. componentの`OnBeginSimulation` / `OnSimulate`で取得してよいのは「自分のentityと子孫」だけ

Find系や親、Playspace、デバイス参照など、他のentityから取る処理は、ラウンド開始後（開始イベント）まで待ちましょう。その前だと、相手の初期化がまだ終わっていない可能性があります。取ったものは「取得済みか」をoptionで持って、使う前に確かめ、まだなら取り直すかログを残してください。

事前検査の道具を、先に共通部品として置いておくのがオススメです。依存先のcomponentが見つかるまでログを出しながら待つ関数と、失敗を「初期化失敗」の一覧に残す関数です。一覧を見れば黙って止まるのを防げて、通しテストでは0件を合格の基準にできます。

また、後からシーンに加わるentity（prefabを生成した直後など）のtransformは原点になります。近くのものを探す処理など、位置に頼る初期化は、見つかるまで再試行して遅らせてください。

### 9. UMGのVerseフィールドを足したら、構築する箇所で初期値を入れる（3600）

ウィジェットに色やマテリアル型のフィールドを足すと、ウィジェットを作る箇所に初期値が無くて3600になります。作る側の関数で初期化してあげましょう。アイコンはマテリアルのテクスチャパラメータにすると、丸く切り抜く処理もマテリアル側でできます。

## やってしまいがちな書き方

ヘルパー関数で既定値を作ろうとして3582が出ても、エフェクト指定子の付け替えでは直りません。`block:`か`<constructor>`に移してください。また、v43の`<final>`フィールド参照を「何でも計算できるようになった」と読むことや、親子のblockの順番を当てにすることも避けましょう。

## 確認したこと
- 公式ドキュメントで確認: 節1の関数呼び出しの禁止、節3、節5から節7の決まり。
- 未検証: 節1の`MakeProxyListenable`以外の標準関数（他の標準`<converges>`関数を含む）でも呼べるかどうか。
- 未検証: 節2の、v43の条件の理由と読み方（推測）。vector3などの演算子が3582になる可能性。
- 節2の演算子の決まりは公式ドキュメントが元で、UEFNのビルドでは確認していません。
- 未検証: 節3の、失敗コンテキストでの巻き戻りと生成できなくなる点（エフェクトの規則からの推論）。
- 確認済み（v43.00）: 節5の委譲より前に書いたフィールドが残ること、カメラの複製の結果。
- 片側だけ確認: 節8の取り方（実運用で採用した決まり）。
- ビルドで確認: 節9の3600。

## 関連
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [OutcomeTypes.md](OutcomeTypes.md)
- [SaveDataPatterns.md](SaveDataPatterns.md)
- [ClassAndTypeDesign.md](ClassAndTypeDesign.md)
