# class

> 要約: コピーしたつもりの値を書き換えたら元も変わった、`=`で比べられない、といった`class`の参照型ならではの話をまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
名前 := class:                  # 継承なし
名前 := class(親class, interface):
    フィールド:型 = 既定値
    var 書き換え可:型 = 既定値
    メソッド(引数):戻り値 = 本体
```

定義できるのはモジュール直下だけで、関数の中に書くとV3502です。型引数を取るclassは、`名前(t:type) := class:`と書きます。

親classは1つだけ（2つ指定するとV3589）で、interfaceはいくつでも持てます。同じinterfaceを2回並べるとV3592です。

## フィールド
既定値の無いフィールドは、作るときに必ず指定します（V3600）。`var`でないフィールドは書き換えられません（V3509）。

自分の型のoptionをフィールドに持つこともできます。これはstructではできません。

フィールドの既定値では関数を呼べません（V3582）。計算が必要な場合は、`block:`か[constructor](constructor.md)の関数を使います。

## 比べるとき
classは、そのままでは`=`で比べられず、mapのキーにもできません（V3509）。[unique](unique.md)を付けると、同じ実体かどうかで比べられるようになります。

## 継承の注意
親のメソッドから呼んだメソッドでも、実際の型のoverrideが呼ばれます。interfaceのメソッドと同じ名前を`<override>`なしで定義すると、V3523になります。

気を付けたいのが、継承したclassの`block:`です。親と子で実行される順番が、実行環境によって逆になります。順番に依存するコードは書かないでください。

## 確認したこと
- 確認済み（v44.10）: override、`super`、`Self`、フィールドのoverride、基底の型の変数からの呼び出し。子の型へのキャストは成功し、別の子の型へは失敗すること。
- 公式ドキュメント: 親と子の`block:`の順番が、実行環境によって逆になること。

## 関連
[struct](struct.md) ／ [interface](interface.md) ／ [archetype](archetype.md) ／ [super](super.md) ／ [self](self.md) ／ [subtype](subtype.md) ／ [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
