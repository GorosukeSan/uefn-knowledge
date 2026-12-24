# hero_chest_rank

> 要約: [hero_chest_device](../hero_chest_device/README.md)の宝箱の良さを表す値です。低い方からC、B、A、Sです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
宝箱の`ChestRank`に入れると、中身と、宝箱の上に浮かぶランクの表示が決まります。難しさに合わせてごほうびを変えるときに使います。

```verse
# 早く攻略したほど、良い宝箱にする
if (ClearSeconds < 60.0):
    set Chest.ChestRank = hero_chest_rank.S
else if (ClearSeconds < 180.0):
    set Chest.ChestRank = hero_chest_rank.A
else:
    set Chest.ChestRank = hero_chest_rank.C
```

画面に出す文字が欲しいときは、`case`で分けなくても、宝箱の`GetRankAsString()`で取れます。

## 宣言
```verse
hero_chest_rank<public> := enum<open>:
    C
    B
    A
    S
```

## 値
| 値 | 意味 |
| --- | --- |
| `C` | 一番低いランク。 |
| `B` | 下から2番目。 |
| `A` | 上から2番目。 |
| `S` | 一番高いランク。 |
