# @available

> 要約: digestにあるはずのAPIが「無い」と言われるときや、`@available`を自分でも使いたくなったときに読むページです。
> 対象: UEFN v44.10

## 書き方
```verse
# digest に出てくる形。自分のコードには書けない
@available {MinUploadedAtFNVersion := 4400}
```

`@available`は、定義を「このバージョン以降にアップロードした島にだけ見せる」ための属性です。値はバージョン番号で、4300ならv43.00を表します。

digestには出てきますが、ユーザーのコードには付けられません。書くとV3593（アクセス違反）になります。`using { /Verse.org/Native }`が無ければV3506です。そのため、自作のAPIをバージョンごとに分ける用途には使えません。

## APIが見つからないとき
条件を満たさない島では、その名前は無いものとして扱われます。自分の定義と名前がぶつかるのを避ける仕組みです（[名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)）。

もしdigestにあるはずのAPIが「無い」となった場合は、島をアップロードしたバージョンと`@available`を確かめてみてください。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

version_demo_device := class(creative_device):
    # 普通のコードにこの属性は要らない
    OnBegin<override>()<suspends>:void =
        Print("available APIs are filtered by the upload version")
```

普通のコードでは、このように何も付けずに書けば大丈夫です。どのAPIが見えるかは、島をアップロードしたバージョンで決まります。

## digestで付いているもの
付けられる定義は、class、struct、データ、関数、enumとその要素、interface、属性、型エイリアス、モジュールなどです。

コンパイラーのソースでは、抽象関数やoverrideのバージョン指定が型や親と矛盾すると、V3700 / V3703を出す作りになっています。

## 関連
[experimental](experimental.md) ／ [deprecated](deprecated.md) ／ [名前衝突・モジュール公開・ファイル名の一意性](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
