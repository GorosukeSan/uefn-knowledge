# internal

> 要約: 別のモジュールから使おうとしたらV3593になった、というときの原因になる`<internal>`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
X<internal>:int = 1
token<public> := class<internal>:      # 型は見えるが、外では生成できない
```

`<internal>`は、同じモジュールとその子モジュールの中だけで使えるアクセス指定子です。モジュール直下の定義と、classやinterfaceのメンバーは、何も書かないとこれになります。

## 型は見せるけれど作らせない
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

store := module:
    # 型は見えるが、外では生成できない
    token<public> := class<internal>:
        Value<public>:int = 7

    MakeToken<public>()<transacts>:token =
        token{}

internal_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Token := store.MakeToken()
        Print("value={Token.Value}")
```

tokenは型が`<public>`で、`class<internal>`なので、モジュールの外から型は見えても生成はできません。外のコードはMakeTokenを呼んで受け取ります。

別のモジュールで`class<internal>`を直接生成しようとすると、V3593になります。また、`class<internal>`にデフォルト値の無い`<private>`フィールドを置いた場合も、V3593になります。

## どこから使えるのか

同じモジュールであれば、別のファイルからも使えます。子モジュールからは、親のinternalを使えます。

別のモジュールや、親から子モジュールのinternalを使おうとするとV3593です。別のモジュールから使う定義には、`<public>`を付け忘れないようにしましょう。

ほかの指定子との違いは[アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)にまとめています。

## 付けられる場所

モジュール直下の定義、classやinterfaceのメンバー、`var`の読み書き、`class<...>`・`struct<...>`・`interface<...>`（生成や継承の範囲）に付けられます。structのフィールドには付けられません（V3594）。structのフィールドは、何も書かなければpublicです。

`class<internal>`のclassは、別のモジュールでは継承もできません。`interface<internal>`も、別のモジュールでは実装できません（どちらもV3593）。

`var<internal> X<public>`とすると、外から読むことはできますが、`set`はV3509になります。

別のモジュールの子クラスから、親のinternalのメンバーをoverrideしようとするとV3593です。実装の無いinternalのメソッドを持つinterfaceは、別のモジュールでは実装できません。外で実装してもらうメソッドには`<public>`か`<protected>`を付けてください。

publicな関数の戻り値をinternalの型にするとV3593です。型の別名`a := c`に付けられるのは、`<public>`、`<internal>`、`<scoped {...}>`です。`<protected>`と`<private>`はV3594になります。

## 関連
[public](public.md) ／ [private](private.md) ／ [protected](protected.md) ／ [scoped](scoped.md) ／ [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)
