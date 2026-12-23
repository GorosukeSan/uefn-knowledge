# @import_as

> 要約: digestの型に付いている`@import_as`は何なのか、自分のコードに書けるのかを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書けない）
@import_as("/Script/...")
```

`@import_as`は、digestの型がエンジン側のどの型の別名かを表す属性です。ユーザーは付けられず、書くとV3593になります（`using { /Verse.org/Native }`が無ければV3506です）。

## 自分のコードでは型を使うだけ
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

import_as_demo_device := class(creative_device):
    # ユーザーのコードでは付けず、型を使うだけ
    OnBegin<override>()<suspends>:void =
        Print("import_as appears only in digests")
```

digestの宣言を写すときに、属性ごと持ってきてしまうとエラーになります。自分のコードでは何も付けず、型を使うだけで大丈夫です。

## 読むときの手がかり

引数はエンジン側の型のパスなので、digestを読むときに元の型を調べる手がかりになります。

付くのはclass、struct、enum、interface、モジュールです。能力やミニマップ関連の型、`rotation`などに付いていて、`<native>`な`struct<concrete>`や`enum<open>`が多いです。

## 関連
[native](native.md) ／ [epic_internal](epic_internal.md)
