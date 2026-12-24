# sight_detection_event
> Summary: The event that tells you something came into view or was lost.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
It reaches `OnReceive` on the entity you registered with `Subscribe` on a [sight_detector_component](../sight_detector_component/README.md). It comes as a `scene_event`, so cast it with `sight_detection_event[SceneEvent]`.

Get the other entity with `DetectedEntity.GetEntity[]`. It is a handle, so this fails if the entity is already gone.

## How to use it
A guard that keeps a list of everyone in view. Add it to the receiving entity.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }

watch_list_component<public> := class<final_super>(component):
    # Events from when something came into view
    var Sights:[]sight_detection_event = array{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent]):
            case (Sight.DetectionState):
                sense_detection_state.Active => set Sights += array{Sight}
                sense_detection_state.Inactive => ForgetLost()
                _ => {}
        false

    # Drops the ones no longer in view
    ForgetLost()<transacts>:void =
        set Sights = for (Sight : Sights, Sight.Detector.GetCurrentSightData[Sight.Emitter]):
            Sight

    # Everyone in view now, each listed once
    GetVisible<public>()<transacts>:[]entity =
        ForgetLost()
        var Targets:[]entity = array{}
        for (Sight : Sights):
            if:
                Target := Sight.DetectedEntity.GetEntity[]
                Target.IsInScene[]
                not Targets.Find[Target]
            then:
                set Targets += array{Target}
        Targets
```

If one target has several parts that can be seen (emitters), events arrive for each part. Removing the target on a single `Inactive` would drop it from the list while another part is still in view. So the example keeps the events from when things came into view and asks `GetCurrentSightData` whether each is still seen. Read the list with `GetVisible()`.

## Behavior and notes
`Active` arrives when something enters the view and `Inactive` when it leaves. In v44.00 a box 500 cm ahead gave `Active`, and moving it directly behind gave `Inactive`.

`SightData` stays as it was at that moment. For the value while in view, ask `Detector` with [GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md).

The type is experimental, so an island using it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Perception event for Sight.
sight_detection_event<public> := class(sense_detection_event):
    # The `sight_emitter_component` that produced this detection.
    Emitter<public>:component_handle(sight_emitter_component)

    # The `sight_detector_component` that observed this detection.
    Detector<public>:sight_detector_handle

    # The entity this perception attributes to.
    DetectedEntity<override>:entity_handle

    # The detection state at event time.
    DetectionState<override>:sense_detection_state

    # Snapshot of the sight_data at event time.
    SightData<public>:sight_data
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Emitter` | `component_handle(sight_emitter_component)` | Handle of the component that was seen. |
| `Detector` | `sight_detector_handle` | Handle of the component that saw it. |
| `DetectedEntity` | `entity_handle` | Handle of the entity that was seen. |
| `DetectionState` | `sense_detection_state` | `Active` on entering, `Inactive` on leaving. |
| `SightData` | `sight_data` | How it looked at that moment. |

## Related
- [sight_detector_component](../sight_detector_component/README.md)
- [sight_filter](../sight_filter/README.md)
- [sight_data](../sight_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
