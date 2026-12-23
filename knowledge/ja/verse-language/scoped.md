# scoped

> 要約: 特定のモジュールにだけ中身を見せたいときの`<scoped {モジュール, ...}>`を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

vault := module:
    # auditor モジュールからだけ見える
    Secret<scoped {auditor}>:int = 42

auditor := module:
    Read<public>()<computes>:int =
        vault.Secret
```

vaultの中の`Secret`は、auditorモジュールからだけ見える値です。`public`にすると誰からでも読めてしまいますが、`scoped`なら見せる相手を名指しできます。

テストや別の機能など、決まった相手にだけ中身を覗かせたいときに使う指定子です。

## 書き方
```verse
# 断片
X<scoped {b}>:int = 1
Y<scoped {b, c}>:int = 1
S<public> := scoped {b}
```

モジュールは複数指定することもできます。また、`S := scoped {b}`のように名前を付けておけば、`X<S>`と書けます。

付けられるのは、classのメンバー、classの型名、モジュール直下の定義です。

## どこから参照できるのか

| 参照する側 | 結果 |
|---|---|
| 指定したモジュール（複数指定も可） | 通る |
| 指定したモジュールの子モジュール | 通る |
| 定義した側のモジュール | 通る |
| 指定していないモジュール | V3593 |

## 公開するコードに使う前に

`<scoped>`を付けた宣言は、v44.10の型チェックとUEFNのビルドを通ります。v44.10のdigestには`<scoped`の宣言がありません。

## 関連
- [public](public.md) / [internal](internal.md) / [private](private.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)
