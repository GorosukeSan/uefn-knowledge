# sidekick_reaction

> 要約: Sidekick が再生できるリアクションの一覧を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# The set of available reactions that can be played on the Sidekick
sidekick_reaction<native><public> := enum<open>:
    Happy
    Dance
    Emote
    Angry
    Worried
    Attack
    HitReact
    Sleeping
    Eat
```

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
