# advanced_storm_controller_device

> 要約: バトルロイヤルのように、何フェーズも続くストームを作るデバイスです。最大50フェーズまで作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
少しずつ範囲をせばめて、最後の1か所まで追い込みたいときに使います。1回縮むだけで足りるなら、[basic_storm_controller_device](../basic_storm_controller_device/README.md)の方が設定が少なく済みます。

## 使い方
置いたままだと、用意された10フェーズで進みます。フェーズごとの場所や縮み方を決めたいときは、詳細パネルの「カスタムストームフェーズを使用する」（*Use Custom Storm Phases*）を「はい」にして、[advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md)を置き、受け持つフェーズを割り当てます。最後の場所をランダムに選ぶ例も、ビーコンのページにあります。

この型だけの関数やイベントはありません。`GenerateStorm`などの関数は、親の[storm_controller_device](../storm_controller_device/README.md)で説明しています。

## 宣言
```verse
# Used to control a Battle Royale-style storm with up to 50 phases.
#
# Like `basic_storm_controller_device`s, you can use this storm to keep players inside a playable area, but unlike the `basic_storm_controller_device`, this device generates multiple storm phases. When used in conjunction with `advanced_storm_beacon_device`s, you can customize each phase of the storm by applying one or more beacons and setting customization options for the specific phase you assign to that beacon.
advanced_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```

## 関連
- [storm_controller_device](../storm_controller_device/README.md)
- [advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md)
