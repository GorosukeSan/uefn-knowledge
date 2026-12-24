# locale

> 要約: [message](../message/README.md)を文字列にするときの、言語の設定を表す型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 動きと注意点
この型の値を作る方法も、読む方法も用意されていません（v44.10）。[Localize](../Verse/Localize.md)は、その時点の言語を自動で使います。コードから言語を選んで訳文を切り替えることはできないので、画面に出す文は`message`のまま渡し、各プレイヤーの画面側に訳してもらいます。

## 宣言
```verse
# Used for message localization.
locale<native><public> := struct<epic_internal>:
```

## 関連
- [UI の文言とローカライズ](../../../uefn/03_UI_Presentation/UITextLocalization.md)
