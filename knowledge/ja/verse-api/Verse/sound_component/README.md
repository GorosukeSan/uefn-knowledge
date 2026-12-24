# sound_component

> 要約: `entity`の位置で音を鳴らす`component`です。決まった音を、コードの合図で鳴らしたり止めたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
警報、機械のうなり、宝箱の開く音のように、場所のある音に使います。音量を人ごとに変えるといった細かい操作が要るなら、[オーディオのデバイス](../../../uefn/03_UI_Presentation/AudioDevices.md)を検討します。

## 使い方
警報が出ている間だけ、くり返しの音を鳴らす例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# くり返す音のsound_componentと同じentityに付ける
siren_component<public> := class<final_super>(component):

    AlarmStarted<public>:event() = event(){}
    AlarmStopped<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Sound := Entity.GetComponent[sound_component]):
            defer:
                Sound.Stop()
            loop:
                AlarmStarted.Await()
                Sound.Play()
                AlarmStopped.Await()
                Sound.Stop()
```

合図で鳴らす音は、`AutoPlay`を切っておきます。点けたままだと、ゲームが始まったときにも鳴ります。逆に、滝の音のように鳴りっぱなしでよい音は、`AutoPlay`を点けておけばコードは要りません。

## 動きと注意点
- どの音を鳴らすかは、エディタで付けた音のアセットで決まり、`Play()`では選べません。音を鳴らし分けたいときは、音ごとに子の`entity`を分けて、取り出す相手を変えます。
- 鳴り終わったことを知らせるイベントも、再生中かを調べる関数もありません（v44.10）。鳴り終わりを待つ演出では、音の長さを自分で持っておいて`Sleep`します。
- `SetPresentableToPlayers`で一部の人にだけ見せている`entity`でも、音は消えませんでした（v43.12）。見た目を隠しても、音は全員に届くものとして作ります。
- `Enabled`と`AutoPlay`は、コードからは読むだけです。切り替えは`Enable()`と`Disable()`で行います。

## 宣言
```verse
sound_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    @editable
    var<private> AutoPlay<native><public>:logic = external {}

    # Play the sound asset
    Play<native><public>()<predicts>:void

    # Stop the sound asset
    Stop<native><public>()<predicts>:void

    # Enable the sound component.
    Enable<override><native>():void

    # Disable the sound component.
    Disable<override><native>():void

    # Succeeds if the sound component is enabled, fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    var<private> Enabled<native><public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AutoPlay` `@editable` | `logic` | 自動で鳴らし始めるか。 |
| `Enabled` `@editable` | `logic` | 有効な状態で始めるか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Play` | 鳴らす。 |
| `Stop` | 止める。 |
| `Enable` / `Disable` | 鳴らせるようにする / 鳴らせなくする。 |
| `IsEnabled` | 有効なら成功する。 |

## 関連
- [particle_system_component](../particle_system_component/README.md)
- [音の用意と付け方（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/basic/sound-component/)
