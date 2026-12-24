# stasis_args

> 要約: [PutInStasis](../fort_character/PutInStasis.md)でキャラクターを止めるときに、何を許すかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
三つの項目は、止めている間に許す動きです。`true`にした物だけができます。場面ごとの選び方は、次のとおりです。

| 場面 | `AllowTurning` | `AllowFalling` | `AllowEmotes` |
| --- | --- | --- | --- |
| スタート前の待機。周りは見せたい | `true` | `true` | どちらでも |
| 向きまで固定する演出 | `false` | `false` | `false` |
| 撮影台でポーズを取る | `false` | `true` | `true` |

## 使い方
```verse
Character.PutInStasis(stasis_args{AllowTurning := true, AllowFalling := true, AllowEmotes := false})
```

三つとも書いておくと、読む人が場面を想像しやすくなります。止めてから放すまでの全体は、[PutInStasis](../fort_character/PutInStasis.md)にあります。

## 動きと注意点
- 空中にいる人を`AllowFalling := false`で止めると、その高さに浮いたままになります。ジャンプ中の人も止めるかもしれないなら`true`にします。

## 宣言
```verse
# Parameters for `fort_character.PutInStasis` function.
stasis_args<native><public> := struct:
    # Controls if `fort_character` can still turn while in stasis.
    AllowTurning<native><public>:logic = external {}

    # Controls if `fort_character` can still fall while in stasis.
    AllowFalling<native><public>:logic = external {}

    # Controls if `fort_character` can still perform emotes while in stasis.
    AllowEmotes<native><public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AllowTurning` | `logic` | 向きを変えられるか。 |
| `AllowFalling` | `logic` | 落ちるか。 |
| `AllowEmotes` | `logic` | エモートできるか。 |

## 関連
- [プレイヤーのテレポートとスタシス](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
