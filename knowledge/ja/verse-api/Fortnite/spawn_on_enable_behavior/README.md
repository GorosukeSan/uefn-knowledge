# spawn_on_enable_behavior

> 要約: スポナーを有効にした瞬間に、1体出すかどうかの設定です。[roly_poly_spawner_device](../roly_poly_spawner_device/README.md)で使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使い方
`SpawnOnEnabled`に入れます。次の例は、有効にしても、前のローリーポリーが残っている間は新しく出しません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }

OpenRanch(Spawner:roly_poly_spawner_device):void =
    set Spawner.SpawnOnEnabled = spawn_on_enable_behavior.IfNone
    Spawner.Enable()
```

## 宣言
```verse
# Enum for determining if a spawner should spawn when it becomes enabled
spawn_on_enable_behavior<public> := enum<open>:
    Always
    Never
    IfNone
```

## 値
| 値 | 意味 |
| --- | --- |
| `Always` | 有効にするたびに出す |
| `Never` | 有効にしただけでは出さない |
| `IfNone` | 出ているものがいないときだけ出す |

## 関連
- [roly_poly_spawner_device](../roly_poly_spawner_device/README.md)
