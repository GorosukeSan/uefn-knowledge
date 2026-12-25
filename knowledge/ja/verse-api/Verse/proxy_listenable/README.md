# proxy_listenable

> 要約: イベントを包んで、`Subscribe`と`Await`だけを外へ渡すためのクラスです。`MakeProxyListenable`で作ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
`event`を`listenable`の型で公開しても、中身は`event`のままです。公式の説明では、このクラスは、受け取った側が元の型へキャストして戻すのを防ぐために用意されています。ほかの人が使う部品で、勝手に`Signal`されたくないときに包みます。自分のプロジェクトの中だけで使うイベントなら、`listenable`の型で公開するだけで十分です。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_component<public> := class<final_super>(component):
    # 送れるのはこの component だけ
    ScoreChanged<private>:event(int) = event(int){}

    var Score<private>:int = 0

    # 外へは、送れない形にして渡す
    GetScoreChangedEvent<public>()<reads>:listenable(int) =
        MakeProxyListenable(ScoreChanged)

    AddScore<public>(Points:int):void =
        set Score += Points
        ScoreChanged.Signal(Score)
```

使う側は、普通の[listenable](../listenable/README.md)と同じように`Subscribe`と`Await`を呼びます。元のイベントが`Signal`されると、包んだ側にもそのまま届きます。

## 動きと注意点
- `Subscribe`が返す`cancelable`で、いつもどおり外せます。外したあとは届きません（v44.00）。
- 包んだ物をさらに包んでも、元の`Signal`は1回だけ届きました（v44.00）。
- アップロードのバージョンがv43.00以降の島で使えます。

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

## 関数
| 関数 | 説明 |
| --- | --- |
| `Subscribe` | 元のイベントに直接登録したのと同じ |
| `Await` | 元のイベントの次の`Signal`まで待ち、届いた値を返す |

## 関連
- [listenable](../listenable/README.md)
- [event](../event/README.md)
