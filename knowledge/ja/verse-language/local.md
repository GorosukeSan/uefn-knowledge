# local（`(local:)` 修飾子）

> 要約: 引数の名前がフィールドとぶつかってエラーになる、というときに使える`(local:)`を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
F((local:)X:int):int = (local:)X
(local:)Y := 1
```

引数やローカルの名前に`(local:)`を付けると、外側の同じ名前（フィールドなど）と区別できます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

player_score := class:
    var Score:int = 0

    SetScore((local:)Score:int)<transacts>:void =
        set Self.Score = (local:)Score
```

フィールドのScoreと同じ名前の引数を受け取る関数です。`Self.Score`がフィールド、`(local:)Score`が引数を指します。このように、`(local:)X`と`Self.X`の形で両方を指し分けられます。

`(local:)`を付けずに同じ名前の引数を書くと、V3588やV3532になります。

## 付けられるもの

付けられるのは、引数と、関数の中（`block`の中も）のローカル定義です。

classのフィールドに付けると、V3612の「You can only use (local:) in a function」というエラーになります。

`local`という名前自体は予約語です。`local := 1`と書くと、V3514とV3672が出ます。

## 使いどころ

`(local:)`はdigestの引数名にも使われています。標準ライブラリにあとから名前が追加されても、衝突しなくなります。

とはいえ、まずは具体的な名前にできないかを考えて、できないときに使うのがオススメです。

## 確認したこと
- ビルドで確認（v44.10）: `(local:)Y := X`がUEFNのビルドを通ること。
- 公式ドキュメントの記述: 標準ライブラリに後から名前が追加されても衝突しないこと。

## 関連
- [Self](self.md) / [using](using.md)
- [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md) / [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
