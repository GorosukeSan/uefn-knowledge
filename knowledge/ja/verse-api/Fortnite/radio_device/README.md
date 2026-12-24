# radio_device

> 要約: `creative_device_base` を継承するラジオデバイス。デバイス自身、または登録した1人以上の `agent` に厳選された音楽を再生する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to play curated music from the device or one or more registered `agent`s.
radio_device<public> := class<concrete><final>(creative_device_base):
    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops playing audio from this device.
    Stop<public>():void = external {}

    # Adds the specified agent as a target for the Radio to play audio from
    Register<public>(Agent:agent):void = external {}

    # Removes the specified agent as a target for the Radio to play audio from if previously Registered
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered agents as targets for the Radio to play audio from
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Play` | このデバイスからオーディオの再生を開始する。 |
| [Stop](Stop.md) | このデバイスからのオーディオ再生を停止する。 |
| `Register` | 指定した `Agent` を、ラジオがオーディオを再生する対象として追加する。 |
| `Unregister` | 以前に登録された指定の `Agent` を、ラジオがオーディオを再生する対象から外す。 |
| [UnregisterAll](UnregisterAll.md) | 以前に登録したすべてのエージェントを、ラジオがオーディオを再生する対象から外す。 |
| [Show](Show.md) | このデバイスをワールドに表示する。 |
| [Hide](Hide.md) | このデバイスをワールドから非表示にする。 |
