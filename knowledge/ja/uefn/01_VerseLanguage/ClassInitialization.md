# クラスの初期化（フィールドの初期化式・block・アーキタイプ・コンストラクタ）

> 要約: フィールドの初期化式（既定値）では、標準の `MakeProxyListenable` を除いて関数を呼べない（3582）。計算が必要な値は `block:` か `<constructor>` 関数で入れる。v43.00 で入った「前に宣言した `<final>` フィールドを初期化式で参照できる」は、関数呼び出しの禁止とは別の規則で、関数呼び出しが解禁されたわけではない。クラスのフィールドに初期値を書くとき、初期化の順序に依存する処理を書くときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 8 は片側だけ確認、節 9 はビルドで確認。項目ごとに印を付けた）

## 問題 / 背景
- `var Data:foo = MakeFoo()` は、MakeFoo のエフェクトに関係なく 3582（"divergent calls cannot define data-members"）になる。`<computes>` の純粋な関数でも同じ（公式ドキュメント。理由は「止まることを証明できない呼び出しでデータメンバーを決められない」）。
- アーキタイプ（`x{...}`）の中では `set` できず、各フィールドは `:=` で1回だけ初期化する。
- 継承したクラスの `block:` の実行順は、実行環境によって逆になる。
- v43.00 のリリースノートに「フィールド初期化で前に宣言した `<final>` で非 `@editable` のフィールドを参照できる」とあり、上の 3582 の規則と混同しやすい。

## 解決策

### 1. 初期化式に書けるもの（公式ドキュメント）
| 書ける | 書けない |
|---|---|
| リテラル、アーキタイプ構築（`foo{}`、`array{}`、`map{}`、`false`） | 関数・メソッドの呼び出し（3582。エフェクトに関係なく不可。標準の `MakeProxyListenable` を除く） |
| （v43 以降）前に宣言した `<final>` かつ非 `@editable` のフィールドの参照 | スーパータイプのフィールド、自分自身の参照（v43 でも不可） |
| 標準の `MakeProxyListenable` の呼び出し（未検証: 他の標準関数でも同じかは確かめていない） | 自作関数の呼び出し |
| | `set`（アーキタイプ内も含む） |

### 2. 「関数を呼べない」と「v43 の `<final>` フィールド参照」は別の規則
| | 関数呼び出しの禁止（3582） | v43.00 の `<final>` フィールド参照 |
|---|---|---|
| 何を制限するか | 初期化式の中の**関数呼び出し** | 初期化式の中で、同じインスタンスの**別のフィールドを読む**こと |
| 理由 | 停止性を証明できないため（公式ドキュメント） | 初期化の時点で値が確定していないフィールドを読ませないため（未検証。推測） |
| 許される範囲 | 標準の `MakeProxyListenable` だけ（他の標準関数は未検証） | 前に宣言した・`<final>`・非 `@editable` の3条件を満たすフィールドだけ |

- `<final>` のフィールドはアーキタイプ（`foo{X := 1}`）で上書きできず、既定値が必須（公式ドキュメント）。そのため宣言時点で値が1つに決まる。非 `<final>` のフィールドは生成時に上書きされ得る、`@editable` のフィールドはエディタの値が後から入る、スーパータイプのフィールドはサブクラスで上書きされ得る。v43 の条件はこの3つを除いたものと読める（未検証。推測）。
- 初期化式で呼べるのは、標準の `<converges>` 関数（`MakeProxyListenable` など）に限られると考えて書く（未検証。3582 の正式な文言は「divergent calls（停止しうる呼び出し）」）。`<converges>` は自作の関数には付けられない（公式ドキュメント）ので、**自作関数に参照した値を渡す書き方は v43 以降も 3582**。`MakeProxyListenable` には渡せる（他の標準 `<converges>` 関数は未検証）（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) の 3）。
- 演算子（`+` `*` など）が「関数呼び出し」に数えられるかは未検証（v43.00 では確かめていない）。
```verse
# 断片
grid := class:
    Columns<final>:int = 8
    Rows<final>:int = 4
    Cells:int = Columns * Rows          # リリースノートの記載（`*` を使う式で動くかは未検証）
    # Area:int = Multiply(Columns, Rows) # 関数呼び出しは不可（3582）
```
- 実行時に取得する値（`GetComponent[...]` など）は、v43 以降も初期化式では得られない。ダミー初期化＋`block:` / `OnBegin` での `set` は引き続き必要（→ [OutcomeTypes](OutcomeTypes.md) の 5）。

### 3. 計算が必要な値は `block:` で入れる（公式ドキュメント）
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
（型チェック済み・v44.00）
- block の中では失敗する式も `<suspends>` の呼び出しも書けない（`defer` は書ける）。`return` も書けない。
- block の中から呼ぶ関数は `<transacts>` にする。指定子なしのままだと no_rollback として扱われエラーになる（→ [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) の 6）。
- block を書けるのは class だけ（interface・struct・module には書けない）。
- block はクラスに宣言したエフェクトを超えられない。`class<computes>` の block に `set` を書くとエラー。状態を設定するならクラスは指定なしか `<transacts>`。
- 継承関係があると、Verse VM はサブクラスの block を先に、Blueprint VM はスーパークラスの block を先に実行する。**block の実行順に依存するコードを書かない。**
- block はインスタンスを生成するたびに実行され、生成と同じトランザクションに乗る。生成する場所が失敗コンテキストなら block の副作用も巻き戻り得る。block に no_rollback な処理を入れると、そのクラスを失敗コンテキストで生成できなくなる（未検証。エフェクトの規則からの推論）。
- 既定値の相互依存は避ける。

### 4. アーキタイプの中では `set` できない。共通の中間値は `let:`
アーキタイプの各フィールドは `:=` で1回だけ。複数のフィールドで同じ計算結果を使うときはアーキタイプの中に `let:` 節を置く（宣言だけを書ける）。

### 5. `<constructor>` 関数で検証付きの生成をする（公式ドキュメント）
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
（型チェック済み・v44.00）
- 失敗できる（`<decides>`）、オーバーロードできる、`<suspends>` は付けられない。
- サブクラスのコンストラクタは、自分のフィールドを先に初期化し、最後に親のコンストラクタへ委譲する。
- **同じクラスの別のコンストラクタへ委譲する前に書いたフィールドは、残る。** 委譲先が同じフィールドを書いても、先に書いた値が勝つ。確認済み（v43.00）。公式ドキュメントの「委譲より前の初期化は無視される」とは違うが、実機を正とする。ビルドも通る。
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
- このため、セーブデータの「コピー用コンストラクタへ委譲しつつ一部のフィールドだけ上書きする」書き方（→ [SaveDataPatterns](SaveDataPatterns.md) の 2）はそのまま使える。
- 標準の複製コンストラクタにも使える。v43 の `CloneCameraLens` / `CloneCameraBody` / `CloneCameraState`（カメラの値の複製）は、そのまま呼ぶと元と同じ値の複製になる。委譲の前に変えたいフィールドだけ書くと、そこだけ違う複製ができた（確認済み（v43.00）。下の例で焦点距離だけ 85mm、絞りなど他は元の値）。カメラ側の使い方は `../03_UI_Presentation` を参照。
```verse
# 断片
MakeTeleLens<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0       # 委譲の前に書いたものが残る
    CloneCameraLens<constructor>(Src)
```

### 6. クラス・interface に付けたエフェクトは「生成のエフェクト」（公式ドキュメント）
- `class<computes>` / `struct<transacts>` のような指定は、生成時に許されるエフェクトを表す。
- `class<decides>` / `class<suspends>` は 3512。パラメトリッククラスの `<converges>` は 3565。失敗する生成は `<constructor>` 関数を `<transacts><decides>` で書く。
- `interface<transacts>` を継承するクラスは、少なくとも `<transacts>` が必要（`class<computes>(that_interface)` はエラー）。

### 7. `<concrete>` はすべてのフィールドに既定値を要求する（公式ドキュメント）
interface から既定値のないフィールドを継承した場合、`Field<override>:int = 0` のように値まで書かないと 3519。var や関数型のフィールドも同じ。concrete クラスのサブクラスは concrete でなくてよい。

### 8. component の `OnBeginSimulation` / `OnSimulate` で取得してよいのは「自分の entity と子孫」だけ（片側だけ確認。実運用で採用した規約）
- `Find` 系・親・`Playspace`・デバイス参照など、他の entity から取る処理は、全員の初期化が終わるラウンド開始後（開始イベント）まで待つ。他から取ったものは「取得済みか」を `option` で持ち、使う前に確かめ、まだなら取り直すかログを残す。
- 事前検査の道具を先に共通部品として置く: 依存先の component が見つかるまで待ちつつログを出す関数と、失敗を「初期化失敗」の一覧に残す関数。その一覧を読めば、黙って止まるのを防げ、通しテストで 0 件を判定基準にできる。
- 後からシーンに加わる entity（prefab を生成した直後など）の transform は原点になる。近傍の検索や位置に依存する初期化は、見つかるまで再試行して遅らせる。

### 9. UMG の Verse フィールドを足したら、構築する箇所で初期値を入れる（3600）（ビルドで確認）
- ウィジェットに色・マテリアル型のフィールドを足すと、ウィジェットを作る箇所に初期値が無く 3600 になる。構築する関数で初期化する。アイコンはマテリアルのテクスチャパラメータにすると、円形に切り抜く処理もマテリアル側でできる。

## アンチパターン
- ヘルパー関数で既定値を作ろうとして 3582 を出し、エフェクト指定子を付け替えて解決しようとする（エフェクトでは解決しない）。
- v43 の `<final>` フィールド参照を「初期化式で何でも計算できるようになった」と読む。
- 親子クラスの block の実行順に依存した初期化を書く。

## 関連
- [EffectSpecifiersAndNoRollback.md](EffectSpecifiersAndNoRollback.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [OutcomeTypes.md](OutcomeTypes.md)
- [SaveDataPatterns.md](SaveDataPatterns.md)
- [ClassAndTypeDesign.md](ClassAndTypeDesign.md)
