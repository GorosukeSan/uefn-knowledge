# BurstAssaultRifle_BR_CH4MS1_Common

> 要約: 非推奨です。代わりに`BurstAssaultRifle_OG_CH1S1_Common`を使います。3連射のアサルトライフル（Common）の、以前の名前のクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Weapons`

## 使いどころ
`BurstAssaultRifle_BR_CH4MS1_Common{}`と書いてある所を、`BurstAssaultRifle_OG_CH1S1_Common{}`に置き換えます。変わるのは、名前の`BR_CH4MS1`が`OG_CH1S1`になる所だけです。渡し方は[Weapons](../Weapons/README.md)にまとめています。

## 宣言
```verse
@deprecated {Message := "Please use BurstAssaultRifle_OG_CH1S1_Common instead."}
# Deprecated. Please use BurstAssaultRifle_OG_CH1S1_Common instead.
BurstAssaultRifle_BR_CH4MS1_Common<public> := class<concrete>(entity):
```

- `@deprecated {Message := "Please use BurstAssaultRifle_OG_CH1S1_Common instead."}`: 非推奨
