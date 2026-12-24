# fort_character.IsActive

> 要約: キャラクターがワールドにいて、倒されていなければ成功します。時間をおいて体を操作する前と、復帰を待つときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently fail if this fails. Please test IsActive if you want to handle these failure cases rather than allow them to silently fail.
IsActive<public>()<transacts><decides>:void
```

## 取れただけでは足りない
倒れている間も`GetFortCharacter[]`は成功し、`GetEntity[]`は倒れた場所に残った古い体を返します。範囲や距離の判定に`IsActive[]`を入れないと、残った体が「中にいる人」として数えられます。

また、倒れたキャラクターへの操作の多くは、エラーを出さずに失敗します。効かなかったことに気づく必要があるなら、呼ぶ前に`IsActive[]`を並べてください。

## 復帰を待つ
次の例は、倒されるのを待ち、復帰したら武器を渡し直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 倒された人が復帰したら、武器を渡し直す
rearm_device := class(creative_device):
    @editable
    WeaponGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            spawn{RearmLoop(Player)}

    RearmLoop(Player:player)<suspends>:void =
        if (Character := Player.GetFortCharacter[]):
            race:
                AwaitLeave(Player)
                loop:
                    Character.EliminatedEvent().Await()
                    WaitForRespawn(Character)
                    WeaponGranter.GrantItem(Player)

    AwaitLeave(Player:player)<suspends>:void =
        loop:
            GetPlayspace().PlayerRemovedEvent().Await()
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break

    # 復帰したら戻る
    WaitForRespawn(Character:fort_character)<suspends>:void =
        # 倒された直後の体を見ないように、少し待ってから調べ始める
        Sleep(0.5)
        loop:
            if (Character.IsActive[]):
                break
            Sleep(0.1)
```

`fort_character`は復帰しても同じ物なので、「前と違うか」を比べても復帰には気づけません。`IsActive[]`が一度失敗して、また成功するのを待ちます。

くり返しは、`AwaitLeave`と`race`で並べています。抜けた人は`GetPlayers()`の一覧からいなくなるので、そこで待つのをやめます。これが無いと、抜けた人の分のループが、倒されるのを待ったまま残ります。`Player.IsActive[]`は名前が同じ別の関数で、セーブデータに触る前の確認に使います（[player](../../Verse/player/README.md)）。

## 関連
- [EliminatedEvent](EliminatedEvent.md)
- [人に物をくっつける（リスポーンで起きること）](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
