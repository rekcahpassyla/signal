import { atom, useAtomValue, useSetAtom } from "jotai"
import { atomWithStorage, useHydrateAtoms } from "jotai/utils"
import type { Store } from "jotai/vanilla/store"
import { focusAtom } from "jotai-optics"
import { createScope, ScopeProvider } from "jotai-scope"
import type { ReactNode } from "react"
import { historyAtom } from "../../../hooks/historyAtom"
import { type ControlMode, defaultControlModes } from "../entities/ControlMode"
import type { ControlSelection } from "../entities/ControlSelection"
import { controlRangesAtom } from "./controlRangesAtom"

export function useControlPane() {
  return {
    get controlMode() {
      return useAtomValue(controlModeAtom)
    },
    get controlModes() {
      return useAtomValue(controlModesAtom)
    },
    get selection() {
      return useAtomValue(selectionAtom)
    },
    get selectedEventIds() {
      return useAtomValue(selectedEventIdsAtom)
    },
    get controlPencilMode() {
      return useAtomValue(controlPencilModeAtom)
    },
    get controlCurveType() {
      return useAtomValue(controlCurveTypeAtom)
    },
    get isValueDialogOpen() {
      return useAtomValue(isValueDialogOpenAtom)
    },
    resetSelection: useSetAtom(resetSelectionAtom),
    setControlMode: useSetAtom(controlModeAtom),
    setControlModes: useSetAtom(controlModesAtom),
    setSelection: useSetAtom(selectionAtom),
    setSelectedEventIds: useSetAtom(selectedEventIdsAtom),
    setControlPencilMode: useSetAtom(controlPencilModeAtom),
    setControlCurveType: useSetAtom(controlCurveTypeAtom),
    setValueDialogOpen: useSetAtom(isValueDialogOpenAtom),
  }
}

// atoms
const controlModeAtom = atom<ControlMode>({ type: "velocity" })
const controlPencilModeAtom = atom<"pencil" | "line" | "curve">("pencil")
const controlCurveTypeAtom = atom<"linear" | "easeIn" | "easeOut">("easeIn")
const selectionAtom = historyAtom(atom<ControlSelection | null>(null))
const selectedEventIdsAtom = historyAtom(atom<number[]>([]))
// the value dialog edits the selected events
const isValueDialogOpenAtom = atom(false)
const storageAtom = atomWithStorage<{ controlModes: ControlMode[] }>(
  "ControlStore",
  {
    controlModes: defaultControlModes,
  },
)
const controlModesAtom = historyAtom(
  focusAtom(storageAtom, (optic) => optic.prop("controlModes")),
)

// actions
const resetSelectionAtom = atom(null, (_get, set) => {
  set(selectionAtom, null)
  set(selectedEventIdsAtom, [])
})

// Each stacked panel owns its editing state, while inheriting the shared timeline.
export const createControlPaneScope = (parentStore: Store) =>
  createScope({
    parentStore,
    atoms: [
      controlModeAtom,
      controlRangesAtom,
      controlPencilModeAtom,
      controlCurveTypeAtom,
      selectionAtom,
      selectedEventIdsAtom,
      isValueDialogOpenAtom,
    ],
  })

export function ControlPaneScope({
  scope,
  mode,
  children,
}: {
  scope: ReturnType<typeof createControlPaneScope>
  mode: ControlMode
  children: ReactNode
}) {
  useHydrateAtoms([[controlModeAtom, mode]], { store: scope })
  return <ScopeProvider scope={scope}>{children}</ScopeProvider>
}
