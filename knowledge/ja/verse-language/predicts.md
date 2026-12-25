# predicts（クライアント側の予測実行）

> 要約: 押してから反応が返るまでの遅れが気になる、というときに使える予測実行の`<predicts>`と、書ける場所の制限を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Name()<predicts>:void
Name()<predicts><transacts>:logic
var X<predicts>:int = 0
item := struct<predicts>:
```

`<predicts>`は、ボタンを押した人の端末（クライアント）で先に実行して、サーバーがあとから確定する「予測実行」の指定子です。UEFN v44.10からユーザーのコードで使えます。v43系のコンパイラではV3593になります。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

predicts_device := class(creative_device):
    var Score<public>:int = 0
    var Local<predicts>:int = 0

    OnHit<public>()<predicts>:void =
        # クライアントではすぐ書き換わる
        set Local += 1
        dictate:
            # 普通の var は dictate の中でだけ書く
            set Score += 1
```

`var X<predicts>`にしたLocalは、クライアントですぐに書き換わります。普通のvarであるScoreは、`dictate:`の中で書いています。`dictate:`の中は端末側では動かず、サーバーだけで実行されます。

移動や見た目のように、入力への反応を端末側で早く見せたいときに使います。報酬やダメージのような公平さに関わる処理は、`dictate:`に入れてください。

## dictateの外でできないこと

`dictate:`の外では、普通のvarを読むことも`set`することもできません（V3512）。`<predicts>`の付いていない自作の関数を呼んでもV3512です。`<transacts>`だけでなく、`<reads>`や`<computes>`の関数でも同じなので、呼ばれる側にも`<predicts>`を付けます。

| `<predicts>`の関数の中 | dictateの外 |
|---|---|
| ローカルの`var`、引数、モジュールの定数 | 使えます |
| `Print`、`Floor`などの数学関数、`GetComponent` | 呼べます |
| `struct<predicts>`の生成 | できます |
| 自分のclass、普通のstruct、`entity{}`の生成 | V3512 |
| `Sleep`、`spawn`、`GetSimulationElapsedTime` | V3512 |

どれも`dictate:`の中なら書けます。`<suspends>`の無い関数で`Sleep`を使いたいときは、`dictate:`の中で`spawn`します。`dictate:`は値を返しません。`X:int = dictate:`と受けるとV3509、`:int`の関数の戻り値にするとV3510です。

## 端末側で動く呼び出し元

`<predicts>`を付けただけでは、先に実行されません。端末側で動くのは、入力イベントや`TickEvents.PrePhysics`・`PostPhysics`にサブスクライブした`<predicts>`の関数です。

サーバーのループや、仕掛けのイベントから呼んだ場合は、サーバーだけで動きます。

## 何度も実行されます

予測実行のコードは、1回の入力で何度も実行されます。Printの回数を「入力1回につき1回」と数えてはいけません。回数を数える処理は、`dictate:`の中に置きます。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| 関数（モジュール直下・メンバー・interface） | 可 |
| `struct<predicts>` | 可 |
| `class<predicts>` / `interface<predicts>` | 不可（V3565） |
| classのメンバーのvar | 可 |
| structのフィールド`X<predicts>:int` | 可。structに`var`は書けません（V3607） |
| モジュール直下のvar、ローカル変数 | 不可（V3604） |
| パラメトリックなstruct・関数・フィールド | 不可（V3502） |

## そのほかの決まり

`var X<predicts>`にできる型は、int、float、logic、enum、option、vector3、transform、class参照、structです。配列、map、stringはV3502になります。

overrideで`<predicts>`を足すことはできますが、外すとV3532やV3523になります。

`<predicts>`だけの関数はno_rollback（失敗しても元に戻せない扱い）なので、`if`の条件から呼ぶとV3512です。`if`から呼びたい自作の関数には、`<transacts>`も付けてあげましょう。

digest v44.10では167か所にあり、Print、Floorなどの数学関数、transformの読み書きが含まれます。

## 関連
- [effects](effects.md) / [transacts](transacts.md)
- [エフェクト指定子とno_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
