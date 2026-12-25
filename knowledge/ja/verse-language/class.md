# class

> 要約: コピーしたつもりの値を書き換えたら元も変わった、`=`で比べられない、といった`class`の参照型ならではの話をまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

counter := class:
    var Total:int = 0

    # Value を足して新しい合計を返す
    Add(Value:int)<transacts>:int =
        set Total += Value
        Total

named_counter := class(counter):
    Name:string = "score"

class_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Coins := named_counter{Name := "coins"}
        Shared := Coins
        # 同じ実体なので Coins にも反映される
        Shared.Add(3)
        Print("{Coins.Name}={Coins.Total}")
```

counterは合計を持つclassで、named_counterはそれを継承して名前を足しています。`named_counter{Name := "coins"}`のように、`c{X := 1}`の形で作ります。

見てほしいのは、SharedにCoinsを代入している所です。`class`は参照型なので、代入してもコピーは作られず、同じ実体を共有します。そのため、Sharedに3を足すと、Coins側のTotalも3になります。`B := A`のあとで`B`の`var`を変えると、`A`からもその変更が見える、ということです。

値として丸ごとコピーしたいデータには、[struct](struct.md)を使いましょう。逆に、`c{}`は書くたびに別の実体ができるので、共有したい場合は同じ値を渡してあげてください。

## 書き方
```verse
名前 := class:                  # 継承なし
名前 := class(親class, interface):
    フィールド:型 = デフォルト値
    var 書き換え可:型 = デフォルト値
    メソッド(引数):戻り値 = 本体
```

定義できるのはモジュール直下だけで、関数やほかのclassの中に書くとV3502です。`名前(t:type) := class:`と書くと、型を受け取るclass（パラメトリックなclass）になります。

親classは1つだけ（2つ指定するとV3589）で、interfaceはいくつでも持てます。同じinterfaceを2回並べるとV3592です。

## パラメトリックなclass
```verse
box(t:type) := class:
    Value:t

table(k:subtype(comparable), v:type) := class:
    var Items:[k]v = map{}

MakeBox():box(int) =
    box(int){Value := 1}
```

使うときは、`box(int)`のように型を決めます。mapのキーにする型は、`k:type`だと`[k]v`がV3509になるので、`k:subtype(comparable)`と書きます。

| 書いたもの | 結果 |
|---|---|
| 型を決めずに`box{}`と作る / 引数を`X:box`と書く | V3605 / V3547 |
| `box(t:type) := class(t):`（受け取った型を継承する） | V3590 |
| 自分を同じ型で持つ`Next:?box(t)` | 通ります |
| 自分を別の型で持つ`Next:?box(?t)` | V3509 |
| `<abstract>`、`<final>`、`<unique>`、`<concrete>`を付ける | 通ります |
| `<castable>`を付ける、`component`などを継承する | V3678（[castable](castable.md)） |
| `<persistable>`を付ける | V3502 |

`cat`が`animal`の子のとき、`box(cat)`を`box(animal)`として渡せるかどうかは、中での`t`の使い方で決まります。

| classの中での`t`の使い方 | 渡せる向き |
|---|---|
| `Value:t`のように読むだけ | `box(cat)`を`box(animal)`として渡せます |
| `Put(X:t):void`のように引数で受け取るだけ | 逆に、`box(animal)`を`box(cat)`として渡せます |
| `var Value:t`、または受け取りも返しもする | どちらの向きにも渡せません（V3509、戻り値ならV3510） |

また、`var Value:t`のようなフィールドがあるclassは、`where t:type`の関数で受け取れません（V3552）。回避する書き方は[where](where.md)にまとめています。

## 指定子の引き継ぎと組み合わせ
指定子は`class<abstract><castable>`のように並べて書きます。順番はどれが先でも大丈夫です。

| 指定子 | 子に引き継がれるか | 一緒にできないもの |
|---|---|---|
| [abstract](abstract.md) | 引き継ぎません | `<concrete>`（V3632） |
| [final](final.md) | 子を作れません（V3569） | — |
| [concrete](concrete.md) | 引き継ぎます。子のフィールドにもデフォルト値が要ります（V3519） | `<abstract>`（V3632） |
| [unique](unique.md) | 引き継ぎます | `<persistable>`（V3664） |
| [castable](castable.md) | 引き継ぎます | パラメトリックなclass（V3678） |
| [final_super](final_super.md) | 引き継ぎません | 親もinterfaceも無いclass（V3679） |
| [persistable](persistable.md) | `<final>`が必須なので、子を作れません | `<unique>`（V3664）、`<final>`無し（V3663）、親やinterface（V3665） |

`class<computes>`のようなエフェクトは、親より狭くできません。何も付けていないclassやinterfaceを継承して`class<computes>`にすると、V3512になります。

## フィールド
デフォルト値の無いフィールドは、作るときに必ず指定します（V3600）。`var`でないフィールドは書き換えられません（V3509）。

デフォルト値の無いフィールドが、classより狭い範囲にしか公開されていないとV3593です。classを作れる場所から、そのフィールドに値を渡せないからです。`<private>`や`<protected>`を付けたフィールドのほか、`c<public> := class:`の中に`X:int`と指定子なしで書いた場合も当てはまります。

自分の型のoptionをフィールドに持つこともできます。これはstructではできません。

フィールドのデフォルト値では関数を呼べません（V3582）。計算が必要な場合は、`block:`か[constructor](constructor.md)の関数を使います。

## 比べるとき
classは、そのままでは`=`で比べられず、mapのキーにもできません（V3509）。[unique](unique.md)を付けると、同じ実体かどうかで比べられるようになります。

## 継承の注意
親のメソッドから呼んだメソッドでも、実際の型のoverrideが呼ばれます。親やinterfaceのメソッドと同じ名前・同じ引数のメソッドを`<override>`なしで定義すると、V3523になります。引数の型が違えば、別のメソッド（オーバーロード）として通ります。フィールドの場合はV3532です。

基底の型の変数から実際の型へのキャストは成功し、別の子の型へのキャストは失敗します。

classに書いた`block:`は、`c{X := 1}`で渡した値が入った後に実行されます。そのため、`block:`の中では渡された値を読めます。

気を付けたいのが、継承したclassの`block:`です。公式ドキュメントでは、親と子で実行される順番が、実行環境によって逆になるとされています。順番に依存するコードは書かないでください。

## 関連
[struct](struct.md) ／ [interface](interface.md) ／ [archetype](archetype.md) ／ [super](super.md) ／ [self](self.md) ／ [subtype](subtype.md) ／ [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
