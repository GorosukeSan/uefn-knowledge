# external

> 要約: digestの宣言をコピーしたらV3558になった、というときの原因の`external {}`について紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## digestに出てくる形
```verse
# 断片（digest に出てくる形。自分のコードには書かない）
名前<native><public>(引数):戻り値 = external {}
var 名前<native><public>:型 = external {}
```

`external {}`は、digestの中で「本体は別の場所にある」ことを示す仮の本体です。自分の`.verse`には書けません。

定数、関数の本体、classのメソッドのどこに書いてもV3558になります。digestの宣言を写すときは、`external {}`と`<native>`を一緒にコピーしないように気をつけてください。

## まだ中身が無い関数の書き方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

external_demo_device := class(creative_device):
    # 未実装の仮置きは、実際の値を返す
    NotImplementedYet()<computes>:int =
        0

    OnBegin<override>()<suspends>:void =
        Print("stub={NotImplementedYet()}")
```

「まだ書いていない」の印として使いたくなるかもしれませんが、代わりに仮の値を返すか、`Err()`を使いましょう。上の例では、とりあえず0を返しています。

## 中身は読み取れません

digestの`external {}`からは、実装も既定値も分かりません。`message`のフィールドの既定値も、同じようにこう表示されます（[LocalizedMessages](../uefn/01_VerseLanguage/LocalizedMessages.md)）。

また、externalは定義の名前にも使えません（V3514）。

## 関連
[module](module.md) ／ [interface](interface.md) ／ [native](native.md)
