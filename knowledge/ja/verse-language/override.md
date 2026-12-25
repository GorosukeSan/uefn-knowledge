# override

> 要約: 親classの関数を子で置き換えようとしたらV3523になった、というときのために、`<override>`の決まりを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
F<override>():int = 2
X<override>:int = 2
OnBegin<override>()<suspends>:void =
```

`<override>`は、親のclassやinterfaceのメンバーを置き換える指定子です。classやinterfaceから受け継いだメソッドとフィールドに付けます。モジュール直下の関数には付けられません（V3523）。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

animal := class:
    Sound()<computes>:string =
        "..."

dog := class(animal):
    Sound<override>()<computes>:string =
        "woof " + (super:)Sound()
```

dogは、animalのSoundを置き換えています。`(super:)Sound()`で親の実装も呼んでいるので、返る文字列は"woof ..."になります。

`(super:)F()`を書けるのは、同じ名前のメソッドの中だけです（[super](super.md)）。

## 変えられるもの

考え方は「親の型として呼ばれても困らないこと」です。引数は親と同じか、もっと広く受け取れる型、戻り値は同じか子の型にできます。エフェクトは減らせますが、増やすことはできません。

エフェクトを増やしたり、戻り値を親の型に広げたりすると、別の関数の扱いになり、V3532やV3523が出ます。

### メソッド
| 変えるもの | 変えられるか |
|---|---|
| 引数の名前（`?`なし） | 変えられます |
| 引数の型 | 広げられます（親が`F(A:dog)`なら`F<override>(A:animal)`）。狭めるとV3532 / V3523 |
| 名前付き引数の名前 | 変えられません（V3523） |
| 名前付き引数のデフォルト値 | 別の値にできます。無くすとV3532 / V3523 |
| 名前付き引数を増やす・減らす | デフォルト値があれば増やせます。減らすとV3523 |
| 戻り値の型 | 子の型に狭められます。`void`と`int`の間では、どちらの向きにも変えられません |
| `<decides>`、`<suspends>` | 外せます。足せません |
| `<transacts>`などのエフェクト | 減らせます。増やせません |

間違えやすいのは、親が`F()<transacts>`で、子が`F<override>()`と指定子を書かない場合です。指定子なしの関数は`<transacts>`よりもできることが多いので、エフェクトを増やしたことになってV3532とV3523が出ます。子にも`<transacts>`を書いてください。反対に、親が指定子なしなら、子に`<transacts>`や`<computes>`を付けられます。

名前付き引数のデフォルト値は、親の型の変数から呼んでも、実際のインスタンスのclassのものが使われます。

### フィールド
| 変えるもの | 変えられるか |
|---|---|
| デフォルト値 | 変えられます。親のメソッドから読んでも、子の値になります |
| 型 | 子の型に狭められます。`int`を`type{X:int where 0 <= X}`にすることもできます |
| `var`のフィールドの型 | 変えられません（V3602） |
| `var`の有無 | 足すことも外すこともできません（V3602） |
| デフォルト値を書かない`X<override>:int` | 書けますが、親のデフォルト値は引き継がれません。作るときに値を渡さないとV3600です |
| `@editable`のフィールドの型 | 変えられません（V3604） |
| フィールドをメソッドに、メソッドをフィールドに | 変えられません（V3602） |

## よくある書き方と結果
| 書いたもの | 結果 |
|---|---|
| 親と同じ形の`<override>` | 通ります |
| `<override>`を書かずに同じ形を定義 | V3523 |
| 親に無い名前に`<override>` / 引数を関係の無い型に変える | V3523 |
| 親と違う引数の型で、`<override>`を付けずに定義 | 通ります（オーバーロードになります） |
| 戻り値の型を省いて`F<override>() := 1` | V3542 |
| 戻り値を子の型に狭める | 通ります |
| 戻り値を親の型に広げる | V3532 / V3523 |
| フィールドに`<override>` | 通ります（型を子の型に狭められます） |
| フィールドを`<override>`なしで再宣言 | V3532 |
| エフェクトを減らす（`<transacts>` → `<computes>`） | 通ります |
| エフェクトを増やす・`<suspends>`や`<decides>`を足す | V3532 / V3523 |
| アクセス指定子を書き直す | V3650 |
| `<final>`のメンバー | V3568 |
| `F<override><final>()` | 通ります（ここから先の子ではoverrideできません） |
| 親の`<private>`のメンバー、別のモジュールの親のinternalのメンバー | V3593 |

## 同じメソッドが2つの親にあるとき
2つのinterfaceに同じ形の`F()`がある場合や、親classとinterfaceの両方にある場合は、`F<override>()`だけだとどちらか決められず、V3609になります。前に親の名前を付けて、それぞれ書きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

runner := interface:
    Start():string

timer_like := interface:
    Start():string

stage := class(runner, timer_like):
    (runner:)Start<override>():string =
        "run"

    (timer_like:)Start<override>():string =
        "timer"
```

## アクセス指定子は書き直しません

overrideで`<public>`を書き直すと、V3650になります。`OnBegin`のようにエンジンから呼ばれるメソッドも、指定子を足さずに`<override>`だけで書きます（[native_callable](native_callable.md)）。

## 関連
- [final](final.md) / [abstract](abstract.md) / [protected](protected.md) / [effects](effects.md)
- [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
