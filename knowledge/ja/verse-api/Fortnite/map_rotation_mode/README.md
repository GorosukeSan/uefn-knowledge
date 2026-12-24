# map_rotation_mode
> 要約: ミニマップを、プレイヤーの向きに合わせて回すかを選ぶ値です。[map_appearance](../map_appearance/README.md)の`RotationMode`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
基本は`Default`のままにして、本人の設定を尊重します。画像に文字が書いてある地図のように、回ると読めなくなる物だけ`Off`にします。

`On`を指定しても、v44.00のセッションでは地図は回らず、矢印だけが回りました。回ることを前提にする前に、実際の表示を確かめてください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_rotation_mode")
# Whether the minimap rotates with the player.
map_rotation_mode<native><public> := enum<open>:
    # Leaves the rotation to the player setting.
    Default
    # The minimap rotates to match the player's facing direction.
    On
    # The minimap keeps a fixed orientation.
    Off
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 値
| 値 | 説明 |
| --- | --- |
| `Default` | 本人の設定に任せる。 |
| `On` | 向きに合わせて回す。 |
| `Off` | 回さない。 |
