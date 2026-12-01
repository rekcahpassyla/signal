import { atom } from "jotai"
import type { DisplayRange } from "../../../components/inputs/DisplayRange"
export const controlRangesAtom = atom<Record<string, DisplayRange>>({})
