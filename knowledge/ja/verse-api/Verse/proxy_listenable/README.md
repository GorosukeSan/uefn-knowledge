# proxy_listenable

> 要約: listenable を包み、元の型へキャストできないようにするクラス。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A listenable class that proxies to an inner implementation to prevent casting.
proxy_listenable<native><public>(payload:type) := class<internal>(listenable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}

    (/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance<private>():tuple(payload, payload) = external {}

    # Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlying listenable directly if it were accessible.
    Subscribe<override>(Callback:type {_(:payload):void})<transacts>:cancelable = external {}

    # Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it were accessible.
    Await<override>()<suspends>:payload = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_proxy_listenable_Variance_Inherited](Verse_proxy_listenable_Variance_Inherited.md) |  |
| [Verse_proxy_listenable_Variance](Verse_proxy_listenable_Variance.md) |  |
| [Subscribe](Subscribe.md) | Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlyin |
| [Await](Await.md) | Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `proxy をさらに MakeProxyListenable して Subscribe → 元の event で Signal(2)` → `nestedProxy count=1 sum=2`
