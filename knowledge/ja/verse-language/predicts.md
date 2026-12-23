# predicts（クライアント側の予測実行）

> 要約: 押してから反応が返るまでの遅れが気になる、というときに使える予測実行の`<predicts>`と、書ける場所の制限を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認

## 書き方
```verse
# 断片
Name()<predicts>:void
Name()<predicts><transacts>:logic
var X<predicts>:int = 0
item := struct<predicts>:
```

`<predicts>`は、押した端末で先に実行して、サーバーがあとから確定する「予測実行」の指定子です。UEFN v44.10からユーザーのコードで使えます。v43系のコンパイラではV3593になります。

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

`var X<predicts>`にしたLocalは、クライアントですぐに書き換わります。普通のvarであるScoreは、`dictate:`の中で書いています。

移動や見た目のように、入力への反応を端末側で早く見せたいときに使います。報酬やダメージのような公平さに関わる処理は、`dictate:`に入れてください。

## dictateの外でできないこと

`dictate:`の外では、普通のvarを読むことも`set`することもできません（V3512）。指定子の無い関数や`<transacts>`の関数を呼んでもV3512です。

## 何度も実行されます

予測コードは、1回の入力で何度も実行されます。Printの回数を「入力1回につき1回」と数えてはいけません。回数を数える処理は、`dictate:`の中に置きます。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| 関数（モジュール直下・メンバー・interface） | 可 |
| `struct<predicts>` | 可 |
| `class<predicts>` / `interface<predicts>` | 不可（V3565） |
| class・structのメンバーのvar | 可 |
| モジュール直下のvar、ローカル変数 | 不可（V3604） |
| パラメトリックなstruct・関数・フィールド | 不可（V3502） |

## そのほかの決まり

`var X<predicts>`にできる型は、int、float、logic、enum、option、vector3、transform、class参照、structです。配列、map、stringはV3502になります。

overrideで`<predicts>`を足すことはできますが、外すとV3532やV3523になります。

`<predicts>`だけの関数はno_rollbackです。`if`から呼びたい自作の関数には、`<transacts>`も付けてあげましょう。

digest v44.10では167か所にあり、Print、Floorなどの数学関数、transformの読み書きが含まれます。

## 確認したこと
- UEFNの編集セッションで確認: 予測コードが1回の入力で何度も実行されること。

## 関連
- [effects](effects.md) / [transacts](transacts.md)
- [エフェクト指定子とno_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
