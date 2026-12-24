# basic_storm_controller_device

> 要約: 1フェーズだけのストームを作るデバイスです。はじめの範囲から最後の範囲まで、1回だけ大きさが変わります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
試合の終わりに向けて、遊べる範囲を1回だけせばめたいときに使います。何回も縮めたり、縮むたびに場所を変えたりするなら、[advanced_storm_controller_device](../advanced_storm_controller_device/README.md)を選びます。

## 使い方
はじめの範囲・最後の範囲・縮み始めるまでの時間・ダメージは、詳細パネルで決めます。コードから出すときは、「ゲーム開始時にストームを生成」（*Generate Storm On Game Start*）を「いいえ」にして、`GenerateStorm`を呼びます。

この型だけの関数やイベントはありません。出す・消す・動かす関数と、合図で場所を変える例は、親の[storm_controller_device](../storm_controller_device/README.md)にあります。

## 宣言
```verse
# A simplified storm device that provides a way to create a single-phase storm and control its basic behaviors.
# To control multiple phases of the storm see `advanced_storm_controller_device`.
basic_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```

## 関連
- [storm_controller_device](../storm_controller_device/README.md)
- [advanced_storm_controller_device](../advanced_storm_controller_device/README.md)
