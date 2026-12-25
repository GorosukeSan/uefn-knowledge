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
X<scoped {b}>:int = 1
Y<scoped {b, c}>:int = 1
S<public> := scoped {b}
```

モジュールは複数指定することもできます。また、`S := scoped {b}`のように名前を付けておけば、`X<S>`と書けます。

付けられるのは、classやinterfaceのメンバー、モジュール直下の定義（定数、関数、型、モジュール）、`class<scoped {b}>`のような生成の範囲、`var<scoped {b}> X<public>`のような書き込みの範囲です。structのフィールドには付けられません（V3594）。

`S := scoped {b}`は、モジュール直下にだけ書けます。Sも普通の定義と同じようにinternalになるので、別のモジュールで`<S>`と書いて使う場合は`S<public>`にします。

## どこから参照できるのか

| 参照する側 | 結果 |
|---|---|
| 指定したモジュール（複数指定も可） | 通る |
| 指定したモジュールの子モジュール | 通る |
| 定義した側のモジュール | 通る |
| 指定していないモジュール | V3593 |

## 中身まで見えるとは限りません
`<scoped>`が効くのは、付けた定義そのものだけです。中のメンバーや、外側のモジュールの公開範囲は変わりません。

```verse
# NG: V3593。Nameはinternalのまま
vault := module:
    item<scoped {auditor}> := class:
        Name:string = "key"

auditor := module:
    Read(Item:vault.item):string =
        Item.Name
```

この場合は、`Name<public>`か`Name<scoped {auditor}>`にします。入れ子のモジュールの中の定義に付けたときも、途中のモジュールが相手から見えないとV3593になります。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| 無いモジュール`<scoped {nope}>` | V3506 |
| モジュールではないもの`<scoped {some_class}>` | V3614 |
| 空の`<scoped {}>` | V3544 |
| `<public><scoped {b}>`と並べる | V3543 |
| 相手のモジュールの中のinternalなモジュール`<scoped {b.c}>` | V3593（cに`<public>`が必要） |
| classの中で`S := scoped {b}` | V3502 |
| 関数の中の定義に付ける | V3661 |

## 公開するコードに使う前に

`<scoped>`を付けた宣言は、UEFNのビルドを通ります。ただ、v44.10のdigestには`<scoped`の宣言が無いので、標準のAPIから使用例を探すことはできません。

## 関連
- [public](public.md) / [internal](internal.md) / [private](private.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)
