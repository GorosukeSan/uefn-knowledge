# internal

> 要約: 別のモジュールから使おうとしたらV3593になった、というときの原因になる`<internal>`を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
X<internal>:int = 1
token<public> := class<internal>:      # 型は見えるが、外では生成できない
```

`<internal>`は、同じモジュールとその子モジュールの中だけで使えるアクセス指定子です。何も書かないときは、これになります。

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

別のモジュールで`class<internal>`を直接生成しようとすると、V3593になります。また、`class<internal>`に既定値の無い`<private>`フィールドを置いた場合も、V3593になります。

## どこから使えるのか

同じモジュールであれば、別のファイルからも使えます。子モジュールからは、親のinternalを使えます。

別のモジュールや、親から子モジュールのinternalを使おうとするとV3593です。別のモジュールから使う定義には、`<public>`を付け忘れないようにしましょう。

このときのエラー番号は版で違う可能性があり、まだ確認していません（[アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)）。

## 付けられる場所

モジュール直下の定義、classやinterfaceのメンバー、`var`の読み書き、`class<...>`（生成の範囲）に付けられます。

`var<internal> X<public>`とすると、外から読むことはできますが、`set`はV3509になります。

publicな関数の戻り値をinternalの型にするとV3593です。型の別名に付けられるのは、`<public>`か`<internal>`だけです。

## 確認したこと
- 未検証: 別のモジュールから使えないときのエラー番号が、版で違わないかどうか。

## 関連
[public](public.md) ／ [private](private.md) ／ [protected](protected.md) ／ [scoped](scoped.md) ／ [AccessSpecifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
