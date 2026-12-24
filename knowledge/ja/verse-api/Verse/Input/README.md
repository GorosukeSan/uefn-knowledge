# Input（GetPlayerInput）

> 要約: プレイヤーの操作を受け取るためのモジュールです。入口は`GetPlayerInput[Player]`で、ここから取った[player_input](../player_input/README.md)でイベントを受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## GetPlayerInput
渡すのは`agent`ではなく`player`です。デバイスのイベントから使う場合は、先に`player[Agent]`で変換します。NPCは`player`ではないので、そこで失敗します。

失敗することがある関数なので、`if`の条件で呼びます。参加した直後は失敗することがあるため、全員の操作を受け取りたいなら、取れるまで少し待ってやり直してください。繰り返す書き方は[player_input](../player_input/README.md)の例にあります。

同じ名前の関数が`/UnrealEngine.com/ControlInput`にもあります。そちらは非推奨の型を返すので、`using`するのは`/Verse.org/Input`だけにします。

## このモジュールの型
| 型 | 使いどころ |
| --- | --- |
| [player_input](../player_input/README.md) | 1人分の操作の窓口。イベントの取り出しと、入力マッピングの切り替え |
| [input_events](../input_events/README.md) | 1つの操作の、押し始め・離したなどのイベント |
| [input_method](../input_method/README.md) | 今使っている入力方法。案内の出し分けに使う |
| [available_input_devices](../available_input_devices/README.md) | つながっている機器 |
| [input_event](../input_event/README.md)、[input_evaluation_phase](../input_evaluation_phase/README.md)、[InputPriorities](../InputPriorities/README.md) | 試験段階の`Subscribe`で使う |

操作そのもの（`Jump`や`NextTab`）は別のモジュールにあります（[input_action](../input_action/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Access input-related data and settings for a player.
GetPlayerInput<native><public>(Player:player)<transacts><decides>:player_input
```
