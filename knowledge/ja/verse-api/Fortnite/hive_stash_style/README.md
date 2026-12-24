# hive_stash_style

> 要約: [hive_stash_device](../hive_stash_device/README.md)の中に何が見えるかを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`HiveStashStyle`に入れて、開ける前の見た目とインタラクトの文を決めます。変わるのは見た目だけです。仲間を出したいなら、スポナーも結び付けます。

中身が見えることを逆手に取り、宝箱に見える`Loot`から敵を出す使い方もできます。

## 宣言
```verse
hive_stash_style<public> := enum<open>:
    Empty
    Loot
    Trapped
```

## 値
| 値 | 意味 |
| --- | --- |
| `Empty` | 何も見えない。インタラクトの文は`Break Open`。 |
| `Loot` | 宝箱が見える。インタラクトの文は`Break Open`。 |
| `Trapped` | 浮かんだキャラクターが見える。インタラクトの文は`Rescue`。 |
