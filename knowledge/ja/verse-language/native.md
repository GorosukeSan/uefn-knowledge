# native（エンジン側に本体がある宣言）

> 要約: digestに付いている`<native>`は何なのか、自分で書いたらどうなるのかを紹介します。
> 対象: UEFN v44.10

## digestに出てくる形
```verse
Sleep<native><public>(Seconds:float)<suspends>:void
agent<native><public> := class<unique><epic_internal>(entity):
```

`<native>`は、本体がエンジン側（C++）にある宣言の印です。ユーザーのコードには付けられないので、digestを読むときの目印になります。

付いているのは、class、struct、interface、enumとその要素、関数、データです（Epicのコードだけ）。

## 呼ぶのは普通の関数と同じ
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# native の関数を呼ぶのは普通の使い方
Wait()<suspends>:void =
    Sleep(0.5)
```

Sleepもnativeの関数です。`<native>`は「中身がC++」という意味だけなので、呼べないわけではありません。呼べるかどうかは、アクセス指定子で決まります。

ただし、Verseの本体は読めません。挙動は実際に動かして確かめましょう。

digest v44.10では、`<public>`の次に多く使われている指定子です（1,885か所）。

## 自分で書いた場合
| 書いたもの | 結果 |
|---|---|
| ユーザーの関数に`<native>` | V3593とV3553 |
| `class<native>` | V3593 / V3596 / V3553 |
| nativeのclassのメソッドをoverride | 指定子は書かずにoverrideします |

digestの宣言を写すときは、`<native>`ごと持ってこないように気をつけてください。

## そのほかの制約

ユーザーのコードに`<native>`を書くと、上のV3593やV3553と一緒に、次のエラーも出ることがあります。どれも`<native>`を外せば消えるので、一つずつ直す必要はありません。

| 書いたもの | 一緒に出るエラー |
|---|---|
| `F<native>():int = 1`と本体を書く | V3597 |
| nativeでないclassを継承する | V3562 |
| classのメンバーに、nativeでないstructを使う | V3563 |
| 関数の引数や戻り値に、nativeでないstructを使う | V3564 |

## 関連
- [native_callable](native_callable.md) / [epic_internal](epic_internal.md) / [external](external.md)
