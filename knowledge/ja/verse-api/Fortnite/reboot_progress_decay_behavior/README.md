# reboot_progress_decay_behavior

> 要約: リブートの途中で手を離したとき、進み具合がどう減るかを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[reboot_van_device](../reboot_van_device/README.md)の`RebootProgressDecay`に入れます。仲間を戻すのをどれだけ邪魔しやすくするかが、これで変わります。

`InstantReset`にすると、一度離れただけで最初からやり直しです。守る側に厳しい設定になります。少しずつ減らしたい場合は`CustomDecay`にして、減る速さを`DecayRateMultiplier`で決めます。

```verse
# 離れても、ゆっくりとしか減らないようにする
set RebootVan.RebootProgressDecay = reboot_progress_decay_behavior.CustomDecay
set RebootVan.DecayRateMultiplier = option{0.5}
```

## 宣言
```verse
reboot_progress_decay_behavior<public> := enum<open>:
    # Set a custom multiplier on the decay rate.
    CustomDecay
    # Instantly reset progress to zero.
    InstantReset
    # Use Battle Royale's decay rate.
    BattleRoyale
```

## 値
| 値 | 意味 |
| --- | --- |
| `CustomDecay` | 減る速さを`DecayRateMultiplier`で決める。 |
| `InstantReset` | すぐに0へ戻る。 |
| `BattleRoyale` | バトルロイヤルと同じ速さで減る。 |
