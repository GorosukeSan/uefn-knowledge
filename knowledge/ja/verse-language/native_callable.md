# native_callable（エンジンから呼ばれる関数）

> 要約: `OnBegin`はどうして勝手に呼ばれるのか、overrideで指定子を書き直したらエラーになった、というときの`<native_callable>`を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
OnBegin<native_callable><public>()<suspends>:void = external {}

OnBegin<override>()<suspends>:void =
```

`<native_callable>`は、Verseの実装がエンジン（C++）から呼ばれることを示す印です。1行目がdigestに出る形、2行目がユーザー側のoverrideです。

ユーザーが自分の関数に書くと、V3593とV3553になります。ただ、`OnBegin`などをoverrideすることで、実質的には使っています。

## overrideは指定子なしで
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hello_device := class(creative_device):
    # エンジンから呼ばれる。指定子は引き継がれる
    OnBegin<override>()<suspends>:void =
        Print("begin")
```

`OnBegin<override>`と書くだけで、印は引き継がれます。`<public>`や`<native_callable>`を書き足さないでください。アクセス指定子を書き直すと、V3650になります。

## どこに付いているのか

digest v44.10では96か所にあります。`creative_device`の`OnBegin` / `OnEnd`、NPCの`OnBegin` / `OnEnd`、timelineのAbilityPointなどです。付いているのは関数で、Epicのコードだけです。

本体はVerse側にあるので、digestでは`= external {}`になっています。CanActivateのように、`<native><native_callable>`と両方付いた宣言もあります。

この印があるメソッドは、overrideして処理を入れる対象です。呼ばれる順序やタイミングは、このページでは扱いません。

## OnEndでのspawnに注意

`OnEnd`の中でspawnしたコルーチンは、実行されないことがあります（digestの説明）。

## 確認したこと
- ソースで確認: この印が付いているのは関数で、Epicのコードだけであること。

## 関連
- [native](native.md) / [override](override.md) / [suspends](suspends.md) / [external](external.md)
