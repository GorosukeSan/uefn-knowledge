# interface

> 要約: ドアや看板など別々のclassを同じように扱いたい、というときの`interface`の書き方と決まりを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
名前 := interface:
    フィールド:型
    メソッド(引数):戻り値              # 本体なし = 実装が必須
    メソッド(引数):戻り値 = 本体       # 既定の実装
c := class(名前):
    フィールド<override>:型 = 値
    メソッド<override>(引数):戻り値 = 本体
```

`interface`は、実装する側が満たすメソッドとフィールドを定義する型です。本体を持つメソッドや、既定値の付いたフィールドも書けます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

describable := interface:
    Name():string

    # 抽象メソッドを使った既定の実装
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

既定値の付いたフィールドや`var`のフィールドは、実装側で何も書かなくても読めます。

interfaceそのものを作ることはできません（V3502）。

## 複数の実装と継承

classはinterfaceをいくつでも実装できます。interfaceどうしは`interface(a, b)`の形で継承できますが、classを親にすることはできません（V3599）。同じinterfaceを2回並べるとV3592です。

型引数を取るinterfaceも定義でき、`<castable>`や`<unique>`も付けられます。

## 同じ名前のメンバーがあるとき

2つのinterfaceに同じ名前のメンバーがある場合は、`(iface_a:)Run<override>`のように修飾して、別々に実装します（[継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)）。

この`(i:)F()`の形は、親の実装を呼ぶ書き方ではありません（警告V2003）。親の実装は`(super:)`で呼びます。

## 確認したこと
- 確認済み（v44.10）: 既定の実装、上書き、既定のフィールドが、interfaceの型から使えること。

## 関連
[class](class.md) ／ [super](super.md) ／ [override](override.md) ／ [subtype](subtype.md) ／ [comparable](comparable.md)
