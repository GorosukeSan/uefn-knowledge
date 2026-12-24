# guard_alert_level

> 要約: ガードがどこまで気付いているかを表す、4段階の値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 値の意味
| 値 | ガードの状態 |
| --- | --- |
| `Unaware` | 敵に気付いていない |
| `Suspicious` | 敵を見たが、まだ敵だと分かっていない |
| `Alerted` | 敵だと分かっている |
| `LostTarget` | 敵だと分かっているが、もう見えていない |

## 使い方
[guard_awareness_component](../guard_awareness_component/README.md)から受け取ります。変わった瞬間に演出を出すなら`AlertLevelChangeEvent`、今の値を読むなら`AlertLevel`、特定の相手への警戒だけを知りたいなら`GetAlertLevel(相手)`です。段階が変わるたびに処理を分ける完全なサンプルも、そのページにあります。

「何体かのガードのうち、一番警戒している段階」を画面に出したいときは、`enum`のままでは大小を比べられないので、数に直す関数を1つ用意します。

```verse
# 大きいほど危ない
GetDanger(Level:guard_alert_level)<computes>:int =
    case (Level):
        guard_alert_level.Unaware => 0
        guard_alert_level.Suspicious => 1
        guard_alert_level.LostTarget => 2
        guard_alert_level.Alerted => 3
```

`LostTarget`は「あきらめた」ではなく、見失っただけの状態です。隠れきれたと知らせるのは、`Unaware`に戻ってからにします。

[guard_spawner_device](../guard_spawner_device/README.md)で出したガードなら、この値を使わなくても、`SuspiciousEvent`・`AlertedEvent`・`TargetLostEvent`・`UnawareEvent`で同じ4つの変化を受け取れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
    # The guard has not detected any hostile target.
    Unaware
    # The guard has seen a hostile target but hasn't identified it yet.
    Suspicious
    # The guard has identified a hostile target but can't see it any more.
    LostTarget
    # The guard has identified a hostile target.
    Alerted
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [guard_awareness_component](../guard_awareness_component/README.md)
- [guard_spawner_device](../guard_spawner_device/README.md)
