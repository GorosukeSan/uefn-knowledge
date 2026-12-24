# Verse（モジュール直下の関数・値）

> 要約: Verse のモジュール `Verse`。UTC 1970年1月1日からの経過秒数を返すグローバルなクロック `SecondsSinceEpochClock` と、円周率 `PiFloat` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `SecondsSinceEpochClock` | `SecondsSinceEpochClock<public>:clock = external {}` | どこからでも使える clock オブジェクト。1970 年 1 月 1 日 UTC からの秒数（うるう秒は無視）を返す。 |
| `PiFloat` | `PiFloat<public>:float = external {}` | 円周率。円の直径に対する円周の比。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Concatenate](Concatenate.md) | 配列の配列を 1 本につなげる（1 段だけ平らにする）。要素の順序は保たれる。空の配列は何も足さない。`[][]t` から `[]t` を作り、失敗しない。 |
| [MakeClassifiableSubset](MakeClassifiableSubset.md) | インスタンスの配列から、型で問い合わせできる集合（`classifiable_subset`）を作る。`Contains[型]` は「その型（またはそのサブクラス）のインスタンスが入っているか」を見る。`@experimental`。 |
| [operator'+'](operator_add.md) | `InSetL` と `InSetR` の全要素の和集合となる新しい set を返す。 |
| [ToDiagnostic](ToDiagnostic.md) | 任意の値（`any`）を、診断ログにだけ出る不透明な `diagnostic` にする。中身はコードから読めない。`Print` に渡すか、`string` と `+` でつなぐと diagnostic のまま連結できる。 |
| [Err](Err.md) | `Message` のエラーを出して Verse ランタイムを停止する。戻り値の型は `false`（値を返さない）なので、どの型を求められる位置にも置ける。失敗（`<decides>` の失敗）ではなく実行時エラーで、`if` の条件には置けない。 |
| [event](event.md) | payload のない event（`event(tuple())` の別名）。`Signal()` で `Await` 中のタスクを再開し、`Subscribe` の関数を呼ぶ。Await 中のタスクが先に（待ち始めた順に）再開され、そのあとで購読コールバックが呼ばれる。コールバックの順序は `Signal` のたびにランダム。 |
| [Ceil](Ceil.md) | `Val` 以上の最小の `int` を返す。`not IsFinite(Val)` なら失敗する。 |
| [Floor](Floor.md) | `Val` 以下の最大の `int` を返す。`not IsFinite(Val)` なら失敗する。 |
| [Round](Round.md) | `Val` を最も近い `int` に丸めて返す。`Val` の小数部が `0.5` の場合は、最も近い*偶数*の `int` に丸める（IEEE-754 のデフォルトの丸めモード）。`not IsFinite(Val)` なら失敗する。 |
| [Int](Int.md) | 0 方向へ切り捨てて int にする。NaN・無限大では失敗。int の範囲を超える有限の値は失敗ではなく実行時エラーでセッションが止まる。 |
| [ToString](ToString.md) | float / int / char / string を文字列にする。float は C の `printf("%f")` と同じ形（小数点以下 6 桁、指数表記なし）で、NaN は `NaN`、Inf は `Inf`、-Inf は `-Inf`。int はそのまま 10 進。文字列の中の `"{X}"` も同じ関数を通る。 |
| [GetSecondsSinceEpoch](GetSecondsSinceEpoch.md) | UNIX 時刻（1970-01-01 UTC からの秒、うるう秒なし）を float で返す。値は「トランザクション時刻」で、フレームの先頭でだけ更新される。同じフレーム内・同じトランザクション内では何度呼んでも同じ値。 |
| [listenable](listenable.md) | payload のない listenable（`listenable(tuple())` の別名）。`Await` と `Subscribe` の両方ができ、`Signal` は持たない。`event` が実装しているので、`event` を `listenable` として公開すると読み取り専用の窓口になる。 |
| [Localize](Localize.md) | message を今のロケールの string にする。引数つきの message は、埋め込まれた値ごと文字列になる。引数の数値はロケール書式（桁区切りのカンマ、小数 3 桁まで）になり、文字列補間（`"{X}"`）の書式とは違う。 |
| [Join](Join.md) | 配列の要素を区切り文字でつなぐ。string 版（`<computes>`）と message 版（`<transacts>`、v41.00 以降）がある。区切りは要素の間にだけ入り、先頭にも末尾にも付かない。空配列は空文字、要素 1 つは区切りなしでその要素。 |
| MakeLocalizableValue |  |
| MakeMessageInternal |  |
| MakeMessageLiteral |  |
| [Clamp](Clamp.md) | `Val` の値を `A` と `B` の間に収める。引数の順序が違っても正しく処理する。`Val`、`A`、`B` の中央値を返し、`NaN` との比較は `NaN > +Inf` であるかのように扱う。 |
| [Min](Min.md) | `X` と `Y` の小さい方を返す。 |
| [Max](Max.md) | `X` と `Y` の大きい方を返す。 |
| [Sqrt](Sqrt.md) | 平方根。負の値は NaN（失敗しない）。`Sqrt(-0.0) = 0.0`、`Sqrt(Inf) = Inf`、`Sqrt(NaN) = NaN`。 |
| [Sin](Sin.md) | 正弦（ラジアン）。値は -1〜1。±Inf と NaN は NaN を返す（失敗しない）。大きな値（1.0e300 など）でも引数を正しく縮めて計算する。 |
| [Cos](Cos.md) | 余弦（ラジアン）。値は -1〜1。±Inf と NaN は NaN を返す（失敗しない）。偶関数。 |
| [Tan](Tan.md) | 正接（ラジアン）。π/2 は float で正確に表せないため、`Tan(PiFloat / 2.0)` は Inf ではなく約 1.6e16。±Inf と NaN は NaN を返す（失敗しない）。 |
| [ArcSin](ArcSin.md) | `-1.0 <= X <= 1.0` なら、`X` の逆正弦（アークサイン）をラジアンで返す。 |
| [ArcCos](ArcCos.md) | `-1.0 <= X <= 1.0` なら、`X` の逆余弦（アークコサイン）をラジアンで返す。 |
| [ArcTan](ArcTan.md) | 逆正接（ラジアン）。1 引数版は -π/2〜π/2、2 引数版 `ArcTan(Y, X)` は点 (X, Y) の角度を -π より大きく π 以下で返す（**Y が先**）。`ArcTan(0.0, 0.0) = 0.0`。 |
| [Sinh](Sinh.md) | 双曲線正弦 sinh X = (e^X − e^−X) / 2。奇関数。X が 711 以上（-711 以下）で結果があふれて Inf（-Inf）になる。失敗も実行時エラーも起きない。 |
| [Cosh](Cosh.md) | 双曲線余弦 cosh X = (e^X + e^−X) / 2。偶関数で、値は常に 1 以上。X が 711 以上または -711 以下で Inf になる。失敗も実行時エラーも起きない。 |
| [Tanh](Tanh.md) | 双曲線正接 tanh X = sinh X / cosh X。奇関数で、値は -1〜1。大きな \|X\| で ±1 に張りつき、Inf にはならない。 |
| [ArSinh](ArSinh.md) | 逆双曲線正弦。全実数が定義域で、NaN 以外では NaN にならない（ArSinh(Inf) = Inf、ArSinh(-Inf) = -Inf）。奇関数。 |
| [ArCosh](ArCosh.md) | 逆双曲線余弦（1 未満は NaN）。ArCosh(1.0) = 0、ArCosh(Inf) = Inf。失敗しない。 |
| [ArTanh](ArTanh.md) | 逆双曲線正接。定義域は -1 < X < 1。`ArTanh(1.0) = Inf`、`ArTanh(-1.0) = -Inf`、\|X\| > 1 と ±Inf は NaN（失敗しない）。 |
| [Pow](Pow.md) | A の B 乗（float だけ。int 版は v43.12 時点では無い）。失敗しない。負の底に整数でない指数は NaN（`Pow(-8.0, 1.0/3.0) = NaN`）、`Pow(0.0, 0.0) = 1`、`Pow(1.0, NaN) = 1`、`Pow(NaN, 0.0) = 1`、`Pow(0.0, -1.0) = Inf`。 |
| [Quotient](Quotient.md) | ユークリッド除法で定義される商 `X/Y` を返す。つまり、`Y > 0` のとき `Quotient[X/Y] = Floor[X/Y]`、`Y < 0` のとき `Quotient[X/Y] = Ceil[X/Y]` で、`Quotient[X/Y] * Y + Mod[X,Y] = X` が成り立つ。`Y = 0` なら失敗する。 |
| [Mod](Mod.md) | 整数の余りを返す（ユークリッド除算）。結果は常に `0 <= 余り < \|Y\|`（`Mod[-7, 3] = 2`、`Mod[7, -3] = 1`、`Mod[-7, -3] = 2`）。[Quotient](Quotient.md) と組で `X = Quotient[X,Y] * Y + Mod[X,Y]`。Y = 0 なら失敗。`Mod[-2^63, -1]` は失敗ではなく実行時エラー `ErrRuntime_IntegerOverflow`。 |
| [Exp](Exp.md) | e の X 乗。X が約 709.78 を超えると Inf（失敗しない）、約 -745 より小さいと 0。NaN は NaN。 |
| [Ln](Ln.md) | 自然対数（0 は -inf、負は NaN）。Inf は Inf、NaN は NaN。失敗しない。 |
| [Log](Log.md) | 底 B の対数 `Log(B, X)`（**底が先**）。中身は `Ln(X) / Ln(B)` なので、結果が整数になるはずでも誤差が出る（`Log(10.0, 1000.0)` は 2.9999999999999996 で、`Floor` すると 2）。 |
| [Lerp](Lerp.md) | From から To へ Parameter で線形補間する。Parameter が 0〜1 の外でも外挿する（`Lerp(0, 10, 2) = 20`、`Lerp(0, 10, -0.5) = -5`）。式は `From*(1 - Parameter) + To*Parameter` で、Parameter が 0 / 1 のとき From / To がちょうど返る。 |
| [Sgn](Sgn.md) | 符号を返す。int 版は -1 / 0 / 1、float 版は -1.0 / 0.0 / 1.0、NaN なら NaN。`Sgn(-0.0) = 0.0`、`Sgn(Inf) = 1.0`。 |
| [IsAlmostEqual](IsAlmostEqual.md) | `Abs(Val1 - Val2) <= AbsoluteTolerance` なら成功。許容差は**絶対値**（相対誤差ではない）で、境界ちょうどは成功。NaN が絡むと失敗。`IsAlmostEqual[Inf, Inf, 1.0]` も失敗（Inf - Inf = NaN）。 |
| [MakeSuccess](MakeSuccess.md) |  |
| [MakeError](MakeError.md) |  |
| [subscribable](subscribable.md) | payload のない subscribable（`subscribable(tuple())` の別名）。`Subscribe(Callback)` で購読し、返る `cancelable` の `Cancel()` で解除する。`Signal` は持たない。 |
| [MakeProxyListenable](MakeProxyListenable.md) | listenable を包んだ `proxy_listenable` を作る。元の event へ戻れず（`Signal` も使えない）、`Await` と `Subscribe` だけを渡せる。 |
| `Print` | Print 用のログに `Message` を書き、クライアント画面に `Color` で `Duration` 秒表示する。`string` / `message` / `diagnostic` を受け取る。Duration の既定は 2.0 秒、Color の既定は `NamedColors.White`。効果は `<transacts>` で、`<computes>` の関数からは呼べない。 |

## 仕様

## 効果指定子の傾向（digest の宣言、59 件）

## 使い分けの目安
