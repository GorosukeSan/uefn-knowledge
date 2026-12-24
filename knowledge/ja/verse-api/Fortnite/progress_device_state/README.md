# progress_device_state

> 要約: [progress_based_mesh_device](../progress_based_mesh_device/README.md)が、進んでいるか、戻っているか、止まっているかを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`ProgressState`に入れると、時間に合わせた増減が始まったり止まったりします。速さは、デバイスの`ProgressRate`と`RegressRate`で決めます。`CurrentProgress`を自分で書き換えて進める作りなら、`Pause`のままにしておくと、値が勝手に動きません。

```verse
# 人がいればため、いなければ減らす
set Tank.ProgressState =
    if (ChargeArea.GetAgentsInVolume().Length > 0):
        progress_device_state.Progress
    else:
        progress_device_state.Regress
```

`<open>`の列挙なので、値が後から増えることがあります。`case`で分けるときは`_`の行も書きます。

## 宣言
```verse
# The state of a progress_based_mesh_device.
progress_device_state<public> := enum<open>:
    # This device is currently progressing, and will increase its 'CurrentProgress' by its 'ProgressRate'.
    Progress
    # This device is currently regressing, and will decrease its 'CurrentProgress' by its 'RegressRate'.
    Regress
    # This device is currently paused. It will not progress or regress automatically.
    Pause
```

## 値
| 値 | 意味 |
| --- | --- |
| `Progress` | 目標まで、`ProgressRate`の速さで増える。 |
| `Regress` | 0まで、`RegressRate`の速さで減る。 |
| `Pause` | 自動では動かない。 |
