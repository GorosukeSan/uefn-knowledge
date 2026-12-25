# interface

> 要約: ドアや看板など別々のclassを同じように扱いたい、というときの`interface`の書き方と決まりを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
名前 := interface:
    フィールド:型
    メソッド(引数):戻り値              # 本体なし = 実装が必須
    メソッド(引数):戻り値 = 本体       # デフォルトの実装
c := class(名前):
    フィールド<override>:型 = 値
    メソッド<override>(引数):戻り値 = 本体
```

`interface`は、実装する側が満たすメソッドとフィールドを定義する型です。本体を持つメソッドや、デフォルト値の付いたフィールドも書けます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

describable := interface:
    Name():string

    # 抽象メソッドを使ったデフォルトの実装
    Caption():string =
        "[{Name()}]"

door := class(describable):
    Name<override>():string =
        "door"

interface_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Item:describable = door{}
        Print(Item.Caption())
```

describableは、名前を返すNameと、それを使うCaptionを持っています。doorはNameを実装するだけで、Captionはそのまま使えます。

Captionの中で呼んだNameは、実装側のoverrideになります。そのためdescribable型の変数に入れて呼んでも、「[door]」が返ります。

## 実装するときの注意

本体の無いメソッドを実装しないclassはV3591です。実装に`<override>`を付け忘れると、V3523になります。

デフォルト値の付いたフィールドは、`var`のフィールドも含めて、実装側で何も書かなくても読めます。

デフォルト値の無いフィールドは、実装側で`<override>`して値を決めるか、`door{Width := 3}`のように作るときに指定します。どちらも無いとV3600です。`<override>`を付けずに同じ名前のフィールドを書くとV3532になります。

フィールドの型は、overrideのときに子の型へ狭められます。`X:animal`を`X<override>:cat`にする、といった形です。`var`のフィールドの型は変えられません（V3602）。

interfaceそのものを作ることはできません（V3502）。

エフェクトは、実装側で減らすのは自由ですが、増やせません。`F()<suspends>:int`を`<suspends>`なしで実装すると通り、逆はV3523、V3532、V3591が同時に出ます。

## 複数の実装と継承

classはinterfaceをいくつでも実装できます。interfaceどうしは`interface(a, b)`の形で継承できますが、classを親にすることはできません（V3599）。同じinterfaceを2回並べるとV3592です。

同じinterfaceを間接的に2回継承する形（`class(i, j)`で`j`が`i`の子、親classも同じ`i`を実装している、など）は通ります。

interfaceの中で、親のinterfaceのメンバーを`<override>`することはできません（V3523）。デフォルトの実装を変えたい場合は、間に`<abstract>`なclassを置いて、そこでoverrideします。

## 付けられる指定子

| 書いたもの | 結果 |
|---|---|
| `interface<castable>`、`interface<unique>`、`interface<computes>` | 付けられます |
| `interface<abstract>`、`<final>`、`<concrete>`、`<final_super>` | V3596 |
| メンバーに`<final>`（`F<final>():int = 1`） | 付けられます。実装側でoverrideするとV3568 |

`<castable>`と`<unique>`は、実装したclassにも引き継がれます。また、エフェクトを書いていないinterfaceを`class<computes>`で実装するとV3512になります。その場合は、interfaceも`interface<computes>`にしましょう。

## パラメトリックなinterface
`i(t:type) := interface:`のように、型を受け取るinterfaceも定義できます。ただ、同じinterfaceを`class(i(int), i(string))`のように型を変えて2つ並べても、別々には実装できません。

```verse
# NG: V3532
i(t:type) := interface:
    Get():t

c := class(i(int), i(string)):
    Get<override>():int = 1
    Get<override>():string = "a"
```

先に並べた`i(int)`の`Get`だけを書くと通りますが、`c`を`i(int)`や`i(string)`の引数に渡すとV3509になります。`i(string)`の`Get`だけを書いた場合は、V3532のままです。intの分とstringの分でclassを分けて、両方をフィールドに持たせてあげましょう。

| 書いたもの | 結果 |
|---|---|
| `var Value:t`などの`var`フィールド | V3502。`Get():t`のようなメソッドにします |
| `<castable>`を付ける | V3678（[castable](castable.md)） |
| `i(int)[X]`でキャスト | V3502 |

## 同じ名前のメンバーがあるとき

2つのinterfaceに同じ名前のメンバーがある場合は、`(iface_a:)Run<override>`のように、前にinterfaceの名前を付けて別々に実装します（[継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)）。

| 書いたもの | 結果 |
|---|---|
| interfaceの名前を付けずに`Run<override>` | V3609 |
| 外から`X.Run()`と呼ぶ | V3518。`X.(iface_a:)Run()`と書きます |
| 外から`X.Power`とフィールドを読む | V3588。`X.(iface_a:)Power`と書きます |
| 親classに同じ名前のメソッドがあり、interfaceの方を実装していない | V3591 |

最後の行は、親classの`Run`が、interfaceの`Run`の実装としては数えられないためです。`(iface_a:)Run<override>():int = (parent:)Run()`のように、間をつないであげます。

同じ名前のフィールドも、interfaceごとに別の値になります。片方を書き換えても、もう片方は変わりません。

overrideの中で、この`(i:)F()`の形で呼び出しても、親の実装は呼ばれません（警告V2003）。親の実装は`(super:)`で呼びます。

## 関連
[class](class.md) ／ [super](super.md) ／ [override](override.md) ／ [subtype](subtype.md) ／ [comparable](comparable.md)
