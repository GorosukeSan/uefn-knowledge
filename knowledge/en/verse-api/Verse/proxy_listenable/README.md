# proxy_listenable

> Summary: A listenable class that proxies to an inner implementation to prevent casting.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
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

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_proxy_listenable_Variance_Inherited](Verse_proxy_listenable_Variance_Inherited.md) |  |
| [Verse_proxy_listenable_Variance](Verse_proxy_listenable_Variance.md) |  |
| [Subscribe](Subscribe.md) | Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlyin |
| [Await](Await.md) | Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeProxyListenable on a proxy again and Subscribe → Signal(2) on the original event` → `nestedProxy count=1 sum=2`
