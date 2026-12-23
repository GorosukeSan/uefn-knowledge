# clock

> 要約: 時刻を返す interface。timer は ReferenceClock の進みに合わせて進む（timer 自身も clock）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A clock is an object that represents a current time.
clock<native><public> := interface<computes><epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Get the current time from this clock
    GetSeconds<public>()<reads>:float
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetSeconds](GetSeconds.md) | Get the current time from this clock |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `timer A を ReferenceClock にした timer B → A を Pause したとき B は止まるか` → `B(ref A) after0.3s=0.301000 afterApaused0.3s=0.301000`

## 注意点
- ReferenceClock にした timer の元を Pause すると、それに合わせて進む timer も止まる（元が止まった間は秒数が増えない）。
