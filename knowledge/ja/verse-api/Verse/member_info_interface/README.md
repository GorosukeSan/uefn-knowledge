# member_info_interface

> 要約: [agent_group](../agent_group/README.md)で、メンバー1人ずつに持たせる情報の土台です。このインターフェースを継承したクラスだけが、メンバー情報になれます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/AgentGroup`

## 使いどころ
中身は空なので、実装しなければならない物はありません。`score_info := class(member_info_interface)`と書いて、点数や役割など、ほしいフィールドを自分で足します。

名簿をチャンネルや地図に渡すなら、代わりに専用のインターフェースを継承します。どれも`member_info_interface`を継承しています。

| 渡す相手 | 継承する物 |
| --- | --- |
| 自分のコードだけで使う | `member_info_interface` |
| [text_channel](../text_channel/README.md) | [has_text_member_info](../has_text_member_info/README.md) |
| [voice_channel](../voice_channel/README.md) | [has_voice_member_info](../has_voice_member_info/README.md) |
| [map_layer](../../Fortnite/map_layer/README.md) | [has_map_member_info](../../Fortnite/has_map_member_info/README.md) |

## 使い方
インターフェースはいくつでも並べて継承できます。次の例は、同じ名簿をテキストとボイスの両方のチャンネルに渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# 文字でも声でも話せるメンバーの情報
crew_member<public> := class(has_text_member_info, has_voice_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false
    var CanBroadcast<override>:logic = true

CrewRoomName<localizes>:message = "クルー"

# 名簿は 1 つ。どちらのチャンネルにも同じ物を渡す
crew_rooms<public> := class:
    Members<public>:agent_group(crew_member) = agent_group(crew_member){}

    MakeTextRoom<public>():text_channel(crew_member) =
        text_channel(crew_member):
            Name := CrewRoomName
            Group := Members

    MakeVoiceRoom<public>():voice_channel(crew_member) =
        voice_channel(crew_member):
            Name := CrewRoomName
            Group := Members
```

`Members`に人を足せば、両方の部屋の対象になります。作ったチャンネルは、`AddChatChannel`で登録してから使います（[手順](../../../uefn/04_Gameplay_Platform/ChatChannels.md)）。

点数だけを持たせる小さい例は、[agent_groupのサンプル](../agent_group/README.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as being usable as member info in an agent group
member_info_interface<native><public> := interface:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [agent_group](../agent_group/README.md)
- [agent_group_interface](../agent_group_interface/README.md)
