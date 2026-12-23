# native（エンジン側に本体がある宣言）

> 要約: digestに付いている`<native>`は何なのか、自分で書いたらどうなるのかを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片
Sleep<native><public>(Seconds:float)<suspends>:void
player<native><public> := class<unique><epic_internal>(agent):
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

digest v44.10では、指定子の中で最も多く使われています（1,885か所）。

## 自分で書いた場合
| 書いたもの | 結果 |
|---|---|
| ユーザーの関数に`<native>` | V3593とV3553 |
| `class<native>` | V3593 / V3596 / V3553 |
| nativeのclassのメソッドをoverride | 指定子は書かずにoverrideします |

digestの宣言を写すときは、`<native>`ごと持ってこないように気をつけてください。

## そのほかの制約

ほかにも、次のような制約があります。本体のあるnative関数はV3597、nativeのclassの親がnativeでないとV3562です。

nativeのclassにnativeでないstructのメンバーがあるとV3563、nativeの関数の引数や戻り値のstructがnativeでないとV3564になります。これらはユーザーのコードでは再現できていません。

## 確認したこと
- ソースで確認: V3597、V3562、V3563、V3564の制約（ユーザーのコードでは再現できていない）。

## 関連
- [native_callable](native_callable.md) / [epic_internal](epic_internal.md) / [external](external.md)
