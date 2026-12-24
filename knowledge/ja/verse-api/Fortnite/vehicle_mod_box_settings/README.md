# vehicle_mod_box_settings

> 要約: 車の改造パーツ（MOD）が入った箱の、色とアイコンを変えるための設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md)が出す箱の見た目を、Verseから変えるための型です。自分で作って渡すのではなく、デバイスが持っている物を取り出して書き換えます。

| 変える箱 | 取り出す所 |
| --- | --- |
| そのデバイスの箱全部 | `ModBoxOverallSettings` |
| カスタムリストの1件だけ | `ModBoxCustomListSettings[番号]`（0が1番目） |

ただし、v44.00のセッションで`ModBoxOverallSettings`の`PaintColor`と`IconScale`を書き換えたところ、直後に読み返しても元の値のままで、続けて呼んだ`ApplyDefaultVisuals`も失敗しました。色やアイコンは詳細パネルで決めておき、途中で変えたいときは、次の例のようにデバイスごと切り替える方が確実です。

## 使い方
ボーナスタイムの間だけ、コース上の箱を金色の箱に入れ替える例です。色は詳細パネルで付けておき、Verseは出すデバイスを切り替えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bonus_box_device := class(creative_device):

    # 普段の箱
    @editable
    NormalSpawners:[]vehicle_mod_box_spawner_device = array{}

    # 金色にしておいた、ボーナスタイム用の箱
    @editable
    BonusSpawners:[]vehicle_mod_box_spawner_device = array{}

    # ボーナスタイムが始まるまでの秒数
    @editable
    SecondsUntilBonus:float = 120.0

    @editable
    BonusSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        Sleep(SecondsUntilBonus)
        SwitchBoxes(NormalSpawners, BonusSpawners)
        Sleep(BonusSeconds)
        SwitchBoxes(BonusSpawners, NormalSpawners)

    SwitchBoxes(OldSpawners:[]vehicle_mod_box_spawner_device, NewSpawners:[]vehicle_mod_box_spawner_device):void =
        for (Spawner : OldSpawners):
            # DespawnBox は有効な間しか効かないので、先に呼ぶ
            Spawner.DespawnBox()
            Spawner.Disable()
        for (Spawner : NewSpawners):
            Spawner.Enable()
            Spawner.SpawnBox()
```

`BonusSpawners`に入れるデバイスは、詳細パネルで次の3つを変えます。

- 「全体のビジュアルスタイル」（*Overall Visual Style*）を「カスタム(ペイントのみ)」（*Custom (Paint Only)*）にする
- 「ペイントカラー」（*Paint Color*）を金色にする
- 「ゲーム開始時に有効化」をオフにする。オンのままだと、金色の箱が最初から出ます

デバイスが別なので、色だけでなく、ボーナス用に強いMODを選んでおくこともできます。

### リストの1件だけ見た目を変える
「スポーン可能なMOD」（*Possible Mods*）を「カスタムリスト」（*Custom List*）にすると、詳細パネルの「MOD 1: ビジュアルスタイル」のような設定で、MODごとに色やアイコンを決められます。`ModBoxCustomListSettings`に中身が入るのもこのときだけで、ほかの設定では空の配列です。

## 動きと注意点
digestの説明では、それぞれの値は次のように働きます。

- 箱がデフォルトの見た目のときに`PaintColor`か`Icon`を入れると、元の絵柄が消えて、その色やアイコンだけの無地の箱になります。
- `IconColor`と`IconScale`は、`Icon`を入れているときだけ効きます。`IconScale`は0.1〜2.0の範囲に収められます。
- `PaintColor`・`Icon`・`IconColor`は`option`です。1つだけ取り消すなら`false`を入れます。
- `Icon`を読み返せるのは、自分のテクスチャを入れているときだけです。

## 宣言
```verse
# Settings for vehicle mod boxes, used with vehicle_mod_box_spawner_device.
vehicle_mod_box_settings<public> := class<final><public>:
    # A custom paint color on the mod box.
    #  * If the associated mod box uses default visuals, it becomes a blank box with that paint color.
    #  * Setting this value to `false` removes any custom paint color.
    var PaintColor<public>:?color = external {}

    # A custom icon on the mod box. Attempting to return this value will fail unless it's your own texture.
    #  * If the associated mod box uses default visuals, it becomes a blank box with that icon.
    #  * Setting this value to `false` removes any custom icon.
    var Icon<public>:?texture = external {}

    # The custom color of the icon on the mod box. This value has no effect if this entry's icon is not set.
    #  * Setting this value to `false` removes any custom icon color.
    var IconColor<public>:?color = external {}

    # The scale multiplier of the icon on the mod box, clamped between `0.1` and `2.0`. This value has no effect if this entry's icon is not set.
    #  * This value defaults to `1.0`.
    var IconScale<public>:float = external {}

    # Reset visual settings and make the associated mod box use its default non-customized visuals.
    #  * Fails if this is a custom list entry set to `Empty Slot`.
    ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PaintColor` | `var ?color` | 箱の色。`false`なら塗らない。 |
| `Icon` | `var ?texture` | 箱に付けるアイコン。`false`なら付けない。 |
| `IconColor` | `var ?color` | アイコンの色。`false`なら色を変えない。 |
| `IconScale` | `var float` | アイコンの大きさの倍率（0.1〜2.0）。デフォルトは`1.0`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ApplyDefaultVisuals` | 見た目の設定を消して、デフォルトの箱に戻す。カスタムリストの「空のスロット」（*Empty Slot*）では失敗する。 |

## 関連
- [vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md)
