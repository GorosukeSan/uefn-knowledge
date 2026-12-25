# protected

> 要約: 外からは触らせず、子classには使わせたい、というときの`<protected>`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
X<protected>:int = 1
F<protected>():void = {}
c := class<protected>:
```

`<protected>`は、定義したclassやinterfaceと、その子クラスからだけ使えるアクセス指定子です。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

base_counter := class:
    var<protected> Value<public>:int = 0
    Step<protected>()<computes>:int = 1

fast_counter := class(base_counter):
    Advance<public>()<transacts>:void =
        # protected のメンバーは子クラスから使える
        set Value += Step() * 2

Read(Counter:fast_counter)<reads>:int =
    Counter.Value
```

base_counterのValueとStepを、子のfast_counterから使っています。Valueは`var<protected> X<public>`の形なので、外からは読むだけで、子クラスは書けます。

子クラスに実装してもらうメソッドや、子だけが書き換える状態に向いています。子クラスを想定しないのであれば、`<private>`にします。

## overrideしても変わりません

overrideしたメンバーは、子でもprotectedのままです。指定子を書き直すとV3650になるので、overrideで`<protected>`や`<public>`を書き足さないでください。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| class・interfaceのメンバー | 可 |
| classのコンストラクタ（`class<protected>`） | 可 |
| モジュール直下の定義、型エイリアス | 不可（V3594） |
| structのメンバー | 不可（V3594） |

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| 子クラスから親の`<protected>`を読む | 通ります |
| 子クラスから、親の型のほかのインスタンス`O.X`を読む | 通ります |
| クラスの外から`O.X`、生成で`b{X := 2}` | V3593（同じモジュールの中でも同じ） |
| デフォルト値の無い`X<protected>:int` | V3593（作る側が値を渡せないので） |
| `class<protected>`を外から`c{}` | V3593（同じモジュールの中でも同じ。子クラスの生成は通ります） |
| `struct<protected>`、`interface<protected>` | V3594 |
| overrideで指定子を書き直す | V3650 |

## 関連
- [private](private.md) / [public](public.md) / [internal](internal.md) / [override](override.md)
- [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
