# InputPriorities（モジュール直下の関数・値）

> 要約: [player_input](../player_input/README.md)の`Subscribe`に渡す、優先度の定数です。値が大きい順に、入力のイベントが届きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input/InputPriorities`

## 使い方
画面の重なり順と同じように選びます。確認ダイアログは`Modal`、全画面のメニューは`Menu`、プレイしながら使う表示は`HUD`、普段の操作は`Game`です。

間の優先度も作れます。値は`rational`で、そのままでは足し算できないので、`Floor`で`int`にしてから足します。次の例は、メニューの中で、手前のパネルを奥のパネルより先にします。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 奥と手前のパネルで、同じプレイヤーの入力を受け取る
SubscribePanels(Input:player_input, Back:entity, Front:entity):[]cancelable =
    array:
        Input.Subscribe(Back, InputPriorities.Menu)
        Input.Subscribe(Front, Floor(InputPriorities.Menu) + 1)
```

同じ優先度なら、先にサブスクライブした方から届きます。イベントを受け取る側の書き方は[input_event](../input_event/README.md)にあります。

## 動きと注意点
このモジュールも、渡す先の`Subscribe`も`@experimental`なので、公開する島では使えません（v44.10）。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `Modal` | `rational` | 最も高い。確認ダイアログなど |
| `Menu` | `rational` | ポーズ、インベントリ、ショップなどの全画面のメニュー |
| `HUD` | `rational` | ラジアルメニューやクイックスロットなど、プレイしながら使う表示 |
| `Game` | `rational` | 普段の操作。4つの中では最も低い |
