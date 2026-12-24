# Verse（モジュール直下の関数・値）

> 要約: 計算、文字列、時刻、イベントなど、Verseでいちばんよく使う関数のモジュールです。`using`を書かなくても使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## floatをintにする
4つの関数があり、`.5`と負の数で答えが変わります。計算した値を整数に戻すときは、誤差に強い[Round](Round.md)を選んでおくと安心です。

| 関数 | 向き | 1.7 | -1.7 | 2.5 |
| --- | --- | --- | --- | --- |
| [Round](Round.md) | 近い方。ちょうど半分なら偶数 | 2 | -2 | 2 |
| [Floor](Floor.md) | 小さい方 | 1 | -2 | 2 |
| `Ceil` | 大きい方 | 2 | -1 | 3 |
| [Int](Int.md) | 0に近い方 | 1 | -1 | 2 |

`Ceil`は「10個ずつ並べると何ページ必要か」のように、端数があれば1つ増やす計算で使います。4つとも`[]`で呼び、`NaN`と`Inf`では失敗します。また、4つとも`<reads>`の関数なので、`<computes>`の関数の中からは呼べません。呼ぶ側を`<reads>`か`<transacts>`にします。

## intの割り算
`int`どうしを`/`で割ると、答えは`int`ではなく`rational`（分数）になります。整数が欲しいときは`Floor(A / B)`か`Ceil(A / B)`で囲みます。余りは[Mod](Mod.md)です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 125 秒を「2:05」の形にする
FormatTime(TotalSeconds:int)<computes><decides>:string =
    Minutes := Floor(TotalSeconds / 60)
    Seconds := Mod[TotalSeconds, 60]
    Zero := if (Seconds < 10) then "0" else ""
    "{Minutes}:{Zero}{Seconds}"
```

0で割ると失敗するので、割り算は`if`の中か、`<decides>`の関数で書きます。`Quotient[A, B]`も商を返します。割る数が正なら`Floor(A / B)`と同じで、違いが出るのは割る数が負のときです。

## 範囲と補間
| 関数 | 説明 |
| --- | --- |
| [Clamp](Clamp.md) | 値を範囲の中に収める |
| `Min`、`Max` | 小さい方、大きい方を返す。引数は2つだけなので、配列から探すときは`for`で回す |
| [Lerp](Lerp.md) | 2つの値の間を割合で取る |
| `Abs` | 絶対値を返す |
| `Sgn` | 符号だけを取り出す。`-1`、`0`、`1`のどれか |
| [IsAlmostEqual](IsAlmostEqual.md) | 2つの`float`がほぼ同じかを調べる |

`Min`と`Max`は、どちらかが`NaN`だと`NaN`を返します。

## 角度と三角関数
角度はラジアンで渡します。度から直すときは`Degrees * PiFloat / 180.0`です。円の形に物を並べる例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SpatialMath }

# 半径 Radius の円の上に、Count 個の点を等間隔に並べる
MakeCirclePoints(Count:int, Radius:float)<transacts>:[]vector3 =
    for (Index := 0..Count - 1):
        Angle := 2.0 * PiFloat * Index / (Count * 1.0)
        vector3{Forward := Radius * Cos(Angle), Left := Radius * Sin(Angle)}
```

| 関数 | 説明 |
| --- | --- |
| `Sin`、`Cos`、`Tan` | ラジアンの角度を受け取る |
| `ArcSin`、`ArcCos` | 逆関数。-1〜1の外の値は、`NaN`にならず端の答えになる（v44.00）。渡す値が`NaN`かもしれないなら、先に`IsFinite[]`で調べる |
| [ArcTan](ArcTan.md) | 逆正接。`ArcTan(Y, X)`で、点の方向が全方位で分かる |
| `Sinh`、`Cosh`、`Tanh` | 双曲線関数。`Tanh`は、どんな値も-1〜1に収めたいときに使える |
| `ArSinh`、`ArCosh`、`ArTanh` | その逆関数。計算できない値では`NaN`を返す |

`Sin(PiFloat)`は、誤差のためちょうど`0.0`にはなりません。0かどうかは`IsAlmostZero[]`で調べます。

## べき乗・平方根・対数
| 関数 | 説明 |
| --- | --- |
| [Pow](Pow.md) | べき乗。`float`だけを受け取る |
| `Sqrt` | 平方根。負の数では失敗せずに`NaN`を返す。誤差でわずかに負になりそうなら`Sqrt(Max(X, 0.0))`と書く |
| `Exp`、`Ln` | eのべき乗と、自然対数。`Ln(0.0)`は`-Inf`、負の数は`NaN` |
| `Log` | 底を決めた対数。`Log(10.0, 1000.0)`のように底を先に書く |

`Log(10.0, 1000.0)`は、誤差で3よりわずかに小さくなります。`Floor[]`すると2になってしまうので、桁数を数えるなら`Round[]`を使うか、`int`のまま10で割っていきます。

## 文字列とメッセージ
| 関数 | 説明 |
| --- | --- |
| `Print` | 画面とログに出す。`?Duration`で秒数、`?Color`で色を変えられる |
| [ToString](ToString.md) | 数値を文字列にする。`"{Value}"`と書くのと同じ |
| [Join](Join.md) | 配列を、区切り文字を入れてつなぐ |
| [Localize](Localize.md) | `message`を、今の言語の文字列にする |
| [ToDiagnostic](ToDiagnostic.md) | どんな値でも、ログに出せる形にする |

## イベント・結果・配列など
| 関数 | 説明 |
| --- | --- |
| [event](event.md) | 渡す値の無いイベント。`event(){}`で作る |
| `listenable()`、`subscribable()` | 渡す値の無い[listenable](../listenable/README.md)と[subscribable](../subscribable/README.md)の短い書き方 |
| `MakeProxyListenable` | 受け取りだけができる形に包む。使い方は[proxy_listenable](../proxy_listenable/README.md) |
| `MakeSuccess`、`MakeError` | [result](../result/README.md)を作る |
| `Concatenate` | 配列の配列を、1本の配列につなぐ |
| `MakeClassifiableSubset` | 型で中身を聞ける集合を作る。`@experimental`なので、公開する島では使えない。使い方は[classifiable_subset](../classifiable_subset/README.md) |
| [GetSecondsSinceEpoch](GetSecondsSinceEpoch.md) | 現実の時刻。日付が変わったかを調べるときに使う |
| [Err](Err.md) | 実行時エラーを起こして止める |

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `PiFloat` | `float` | 円周率 |
| `SecondsSinceEpochClock` | `clock` | `GetSecondsSinceEpoch`と同じ時刻を返す[clock](../clock/README.md) |

## 関連
- [float](../float/README.md)
- [比較・数値・文字列の落とし穴](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
