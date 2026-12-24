# fort_character.PutInStasis

> 要約: キャラクターをその場に止めます。スタート前の待機、演出中の固定、テレポート直後の勢い消しに使い、`ReleaseFromStasis`を呼ぶまで続きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
PutInStasis<public>(Args:stasis_args)<transacts>:void
```

## 使い方
止めている間に何を許すかを、`stasis_args`の3つの`logic`で選びます。待っている間に周りを見せたいなら`AllowTurning := true`、カメラごと固定する演出なら`false`です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 全員をその場に止めて、3 つ数えてから一斉に放す
start_line_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            HoldAndRelease()

    HoldAndRelease()<suspends>:void =
        Runners := for:
            Player : GetPlayspace().GetPlayers()
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
        do:
            Character
        for (Runner : Runners):
            Runner.PutInStasis(stasis_args{AllowTurning := true, AllowFalling := true, AllowEmotes := false})
        for (Count := 0..2):
            Print("{3 - Count}")
            Sleep(1.0)
        for (Runner : Runners):
            Runner.ReleaseFromStasis()
```

止めた相手は`Runners`に覚えて、放すときも同じ配列を使います。放す直前に全員を調べ直すと、数えている間に倒れた人などが抜けて、止めた相手とずれるためです。

## 空中で止めると浮く
`AllowFalling`を許さずに空中で止めると、体がその高さに残ります。v44.00では、止めている0.5秒は少しも落ちず、放した後の0.5秒で約3m落ちました。

ジャンプ中の人も止める可能性があるなら、上の例のように`AllowFalling := true`にするか、`IsOnGround[]`を待ってから止めます。

## テレポートとの順番
`PutInStasis`の直後の`TeleportTo[]`は失敗するので、移してから止めます。止めたまま向きを変えたいときは、解除、`TeleportTo[]`、もう一度固定、を同じフレームで続けて呼びます。

## 複数の仕掛けから止めるとき
スタシスは重なりません。メニューと演出が同じ人を止めていると、先に終わった方の`ReleaseFromStasis`で、もう片方の固定まで解けます。止める理由を数える持ち主を1つ作り、理由が0になったときだけ放しましょう（[持ち主の書き方](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)の8）。

## 関連
- [stasis_args](../stasis_args/README.md)
- [TeleportTo](TeleportTo.md)
